# Candidate validation record

**Not release acceptance.** All records fictional.

## Original candidate: 48b65613d89234e0b5a9a52348633fc110b9cc64

- Builder executed 90 in-memory deterministic construction checks (not the published Node suite; labels differed). The original remote tree and data bundle were read back. The builder did not execute Node/SQLite/browser tests.
- Independent reviewer Echo reported local execution on the exact original candidate on December 12, 2026: `node dashboards/tests.js` 90/90 passed; `python3 dashboards/verify_sql.py` 12/12 cases reconciled (48 overall and 1,728 group-period KPIs); existing capacity-planner unittest 7/7 passed. Echo additionally recomputed sample KPIs directly from the CSV in all four tracks; matches reported. Results are reviewer-reported, not independently rerun by the builder.
- `expected.json` is a regression fixture calculated from the same synthetic records, not independent ground truth.
- Reviewer conditional pass for synthetic consistency; release blocked by potential identifier disclosure and insufficient differentiation of analytical techniques. Browser behavior and career-history claims were not independently verified.

## Corrections after review (candidate e0f29023570407edf553fbc8eb521a097537f3d8)

Potential identifier generalized in public narrative; issuing employer generalized in portfolio credential descriptions; broad leadership/savings language bounded. Existing credential names and specific Green Belt leadership attribution retained. This does not certify old Git history or employer IP rights.

Reclassified the lead-time dashboard as a fixed-heuristic error demo, removed the false holdout description, and added a separate chronological training/test exercise. In-memory reference calculation performed on 96 training rows and 48 later rows; changing test outcomes did not change fitted parameters. The simulated outcomes intentionally depend on load; no real predictive performance claimed.

Added seven case-shaped boundary checks (including empty/zero denominators and negative margin/savings). SQL parsing switched to SQLite's complete-statement check.

## Stage 1 integration & verification (branch ag-portfolio-stage1-20261213, 2026-12-15)

- **Baseline & regression suites executed:**
  - `node dashboards/tests.js`: **97/97 passed** (12 cases × 6 invariants + CSV parity, ratio/zero-denominator/signed-total checks, 12 business identities, 7 boundary counterexamples).
  - `python3 dashboards/verify_sql.py`: **12/12 SQL cases reconciled** (`48` overall KPIs and `1,728` group-period KPIs across `1,728` synthetic observations).
  - `python3 dashboards/cases/lead-time-validation/holdout.py`: **PASS** (`96` training / `48` holdout chronological fit-isolation verified; `model_mae=1.7382`, `baseline_mae=3.0`, `model_bias=-0.3184`).
  - `python3 -m unittest discover -s demo/capacity_planner/tests -v`: **7/7 passed**.
- **Shared-pool constrained allocation flagship integration (`dashboards/cases/inventory-allocation/shared_pool_allocation.js`):**
  - Integrated the approved augmenting-path `allocate(demands, pools)` solver verbatim alongside a reproducible 180-order, 18-pool, 442-eligibility-edge synthetic relational dataset (`seed=20261213`) and four interactive shortage scenarios (`baseline`, `shortage-25`, `pool-shock`, `restricted-elig`), clearly separated from the legacy 144-row independent-pool baseline.
  - `node dashboards/cases/inventory-allocation/test_shared_pool.js`: **270/270 assertions passed** (`212/212` embedded reference checks including 200 exhaustive-oracle fixtures, `16/16` regressions, `42/42` integration/conservation/filter-invariance/CSV-parity checks; bounded-scale runtimes `3.6–18.8 ms`).
- **Browser & accessibility acceptance (Headless Google Chrome + Python Playwright):**
  - All 12 routes (`#quality-yield` through `#executive-performance`) verified on desktop (`1280×900`) and mobile (`360×800`) with zero console/page errors, zero external network requests, zero horizontal overflow (`scrollWidth <= clientWidth`), `>=44px` touch targets, accessible labels, CSV export downloads matching fixtures, and view-filter invariance (filtering never reallocates or double-counts).
- **Recruiter presentation:** Reordered root `README.md` to lead with historical implemented work before featured technical demos and the 12-case no-clone summary, with truthful synthetic-vs-historical boundaries and no native BI or hosting claims.

## Remaining REV 2 / release gates

- Kairos independent review and acceptance of Stage 1 branch/PR.
- Remaining REV 2 specialized analytical methods across the other cases (e.g., bidirectional ERP reconciliation, SQL window routing checks, OEE loss decomposition, defect Pareto/SPC, capacity finite constraints, as-of lead-time validation) remain open for subsequent stages as directed by Kairos/owner.
- Final confidentiality/employer-IP clearance and owner release approval before any merge to `main` or public hosting.
