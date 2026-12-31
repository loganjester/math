"""Runs every verification script; exits nonzero if any assertion fails. Needs: pip install sympy mpmath"""
import pathlib, subprocess, sys
here = pathlib.Path(__file__).parent; bad = 0
for s in sorted(here.glob("[a-j]_*.py")):
    p = subprocess.run([sys.executable, str(s)], capture_output=True, text=True); bad += p.returncode != 0
    print("PASS" if p.returncode == 0 else "FAIL", s.name)
    if p.returncode: print(p.stderr[-1500:])
sys.exit(bad)
