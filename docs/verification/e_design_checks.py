"""Checks behind the revised designs in docs/discovery-design.md (after the first critique)."""
from math import *
def walk(rule, h, X, x=0.0, y=1.0):
    pts=[(x,y)]
    for _ in range(round(X/h)):
        y=rule(x,y,x-y,h); x+=h; pts.append((x,y))
    return pts
end=lambda r,h:walk(r,h,2)[-1][1]
exact=lambda x:x-1+2*exp(-x)
H=(1,.5,.25,.125)
# Fog Walk: the slip "y + m" agrees with the right rule at h=1, then settles neatly on the WRONG value 2
right=lambda x,y,m,h:y+m*h
slip=lambda x,y,m,h:y+m
assert end(right,1)==end(slip,1)==1
assert [end(slip,h) for h in H]==[1,1.5,1.75,1.875]
assert [round(end(right,h),4) for h in H]==[1,1.125,1.2002,1.2361]
# at h=1/2 the slip's steps have twice the slope of the mark: 63.4 deg down against 45
a,b=walk(slip,.5,2)[:2]; assert abs((b[1]-a[1])/.5-(-2))<1e-12
# Too high is impossible at x=2 for any whole number of steps, but happens by x=3 at h=1.5
assert all(end(right,2/n)<exact(2) for n in range(1,300))
p=walk(right,1.5,3); assert p[1][1]<exact(1.5) and p[2][1]>exact(3)
# Two Throttles: working gate at t=pi/3 (not the crossing)
t=pi/3; vx,vy=3*cos(t),4*cos(2*t)
assert abs(vx-1.5)<1e-12 and abs(vy+2)<1e-12
assert abs(3*sin(t)-2.598)<1e-3 and abs(2*sin(2*t)-1.732)<1e-3
ang=lambda x,y:degrees(atan2(y,x))
head=ang(1.5,-2)
assert abs(ang(.9,-1.2)-head)<1e-9
for bad in (-1.4,-.9,-2,-.4): assert abs(ang(.9,bad)-head)>3, bad   # subtract .6, equal size, copy, add
kappa=abs(vx*(-8*sin(2*t))-vy*(-3*sin(t)))/hypot(vx,vy)**3
assert abs(kappa-.998)<1e-3 and kappa*.4**2/2<.1            # a 0.4-long burst drifts under 0.1
# One Point: loading the naive coefficients 1,2,4,8,16 makes the meters read 1,2,8,48,384
assert [factorial(k)*2**k for k in range(5)]==[1,2,8,48,384]
# replacement card 1,-2,6,-24,120 -> coefficients 1,-2,3,-4,5
assert [d/factorial(k) for k,d in enumerate([1,-2,6,-24,120])]==[1,-2,3,-4,5]
# meter 5 rises 12 when c5 rises 0.1
assert abs(factorial(5)*.1-12)<1e-12
print("PASS e_design_checks.py")
