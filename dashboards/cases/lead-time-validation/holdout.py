"""Time-ordered toy regression; no employer data or production claims."""
import csv
import json
import math
import statistics
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def fit(rows):
    x = [float(r["booking_load"]) for r in rows]
    y = [float(r["actual_days"]) for r in rows]
    mx, my = statistics.mean(x), statistics.mean(y)
    den = sum((v-mx)**2 for v in x)
    if not den:
        raise ValueError("constant training feature")
    slope = sum((a-mx)*(b-my) for a,b in zip(x,y)) / den
    return slope, my-slope*mx, statistics.median(y)

def run(rows):
    train = [r for r in rows if r["month"] < "2025-09"]
    test = [r for r in rows if r["month"] >= "2025-09"]
    if not train or not test:
        raise ValueError("both chronological cohorts required")
    slope, intercept, baseline = fit(train)
    actual = [float(r["actual_days"]) for r in test]
    pred = [intercept+slope*float(r["booking_load"]) for r in test]
    return dict(training_rows=len(train), test_rows=len(test),
                training_end="2025-08", test_start="2025-09",
                slope=slope, intercept=intercept, baseline=baseline,
                model_mae=statistics.mean(abs(p-a) for p,a in zip(pred,actual)),
                baseline_mae=statistics.mean(abs(baseline-a) for a in actual),
                model_bias=statistics.mean(p-a for p,a in zip(pred,actual)))

def main():
    with (ROOT/"data.csv").open(newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    result = run(rows)
    expected = json.loads((ROOT/"holdout-reference.json").read_text())
    for k, v in expected.items():
        got = result[k]
        assert (math.isclose(got,v,rel_tol=1e-9,abs_tol=1e-9) if isinstance(v,(int,float)) else got==v), k
    # Changing only holdout labels must not change trained parameters.
    altered = [dict(r,actual_days=float(r["actual_days"])+1000) if r["month"] >= "2025-09" else r for r in rows]
    after = run(altered)
    assert all(result[k] == after[k] for k in ("slope","intercept","baseline"))
    print(json.dumps(result,indent=2))
    print("PASS reference comparison and chronological fit isolation")

if __name__ == "__main__":
    main()
