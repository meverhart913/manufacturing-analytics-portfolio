# Michael Everhart — Manufacturing & Operations Analytics

**Turning production constraints into better decisions.** I connect six+ years of shop-floor, Lean/continuous-improvement, purchasing/planning, and production-control experience with ERP, SQL, automation, and analytical modeling to solve quality, capacity, inventory, and cost problems.

**M.S. Business Analytics** (UNC Wilmington, GPA 3.9) · **B.S. Mathematics** (Indiana University, GPA 4.0) · **Six Sigma Green Belt** & **Lean Flex Flow Master**

---

## 1. Documented career results (implemented historical work)

Start here for verified career work. Exact employer figures, internal identifiers, and proprietary calculations remain private; narratives distinguish implemented outcomes from unverified long-term financial audits.

| Case study | Decision & operational problem | Method & tools | Evidence status | Target lane & caveat |
|---|---|---|---|---|
| [Manufacturing process improvement](projects/process-improvement/README.md) | Prioritize and fix recurring quality escapes, underutilized heat-treat batching, excess assembly travel, and facility flow bottlenecks | Six Sigma Green Belt DMAIC, Lean Flex Flow, batch/usage analysis, cost/benefit cases, Kaizen facilitation | **Completed historical work**; annualized savings documented in private career records | [OpEx / Transformation](docs/role-map.md#priority-1--operational-excellence--manufacturing-transformation) — exact dollar figures and sustainment logs private |
| [Supply-chain resilience](projects/supply-chain-resilience/README.md) | Remove a recurring internal component bottleneck and protect assembly continuity during global component shortages | Sourcing business case, supplier qualification, VMI replenishment, allocation & ERP policy tuning | **Completed historical work**; documented cost, readiness, and continuity outcomes | [Supply Chain & Planning](docs/role-map.md#priority-3--supply-chain-analytics--systems--strategy) — cross-functional approval; supplier/volume data private |
| [Production document automation](projects/bonded-rod-automation/README.md) | Eliminate repeated manual engineering lookups and calculation errors in recurring shop-floor reporting | Excel / VBA calculation, ordering, print, and archive workflow automation | **Implemented workflow**; career records report reduced manual preparation effort | [ERP & Digital Manufacturing](docs/role-map.md#priority-2--digital-manufacturing--erp--mes--manufacturing-systems) — deployment dates and timed benchmark private |

---

## 2. Featured technical demonstrations & working systems

| Case study | Decision & purpose | Method & tools | Evidence status | Caveat |
|---|---|---|---|---|
| [Qualified inventory & shared-pool allocation](projects/cr4-inventory/README.md) · [Interactive flagship demo](dashboards/cases/inventory-allocation/README.md) | Consolidate fragmented supply records, separate qualified stock from pending evidence, and evaluate shortage exposure across competing shared pools | **Working:** SQL Server / Power Query / Excel classification. **Synthetic flagship:** Augmenting-path constrained allocation (`allocate`, 180 orders, 18 pools, due-date + lexical ID priority) | **Working dashboard in validation** + **Verified synthetic solver module** (`270/270` Node assertions) | Synthetic module uses fictional data (~180 orders); not a production reservation engine, cost optimizer, or ERP execution tool |
| [Capacity under competing demand](demo/capacity_planner/README.md) · [Interactive scenario demo](dashboards/cases/capacity-backlog/README.md) | Compare work-center required hours against regular and overtime capacity before promising delivery dates | Deterministic Python scenario planner (`capacity_planner.py`) + interactive bucket-level dashboard | **Synthetic demonstration** (`7/7` Python unit tests + `144` synthetic records) | Fictional bucket capacities; omits finite routing precedence, material availability, and staffing schedules |
| [Can booking load predict lead time?](dashboards/cases/lead-time-validation/README.md) | Test whether booking load predicts completion lead time better than a constant median baseline | Fixed-heuristic error dashboard + separate Python chronological OLS holdout (`96` train / `48` test rows) | **Synthetic statistical exercise** (`holdout.py` fit-isolation verified) | Outcomes in generated data intentionally depend on load; not proof of real-world predictive accuracy |
| [Manufacturing Price Explorer](projects/price-explorer/README.md) | Support pricing/margin lookups with cached historical summaries and offline exports | C# / .NET / WPF desktop application, local cache, charts, CSV export | **Active development** | Windows end-to-end search-to-chart stability acceptance pending |

---

## 3. Interactive portfolio suite — 12 synthetic case studies across 4 tracks

**No-clone summary (synthetic data only).** [Explore the suite guide](dashboards/README.md) or [open `dashboards/index.html`](dashboards/index.html) locally in any modern browser (no server, account, or external libraries required; hosted web preview is not activated in this candidate). Each case includes 144 fictional records (plus the 180-order shared-pool flagship module in Inventory), SQLite-compatible SQL (`48` overall and `1,728` group-period KPIs reconciled), CSV data, and methodology caveats.

| Track (Role Map Link) | Case study | Decision question | Method & caveat (fictional data only) |
|---|---|---|---|
| **Operational Excellence** ([Priority 1](docs/role-map.md#priority-1--operational-excellence--manufacturing-transformation)) | [Quality & FPY](dashboards/cases/quality-yield/README.md) | Which line needs the next defect-reduction experiment? | Weighted FPY vs final yield; illustrative rates without causal SPC/Pareto |
| Operational Excellence | [Equipment effectiveness](dashboards/cases/equipment-effectiveness/README.md) | Where is scheduled equipment time being lost? | Availability, performance, quality & OEE; lacks event-level downtime codes |
| Operational Excellence | [Process flow & bottlenecks](dashboards/cases/flow-bottlenecks/README.md) | Which stage dominates elapsed lead time? | Queue vs touch time aggregation; independent stage snapshots |
| **ERP & Digital Mfg** ([Priority 2](docs/role-map.md#priority-2--digital-manufacturing--erp--mes--manufacturing-systems)) | [ERP reconciliation](dashboards/cases/erp-reconciliation/README.md) | Which migration exceptions block cutover trust? | Preclassified mismatch & variance metrics; source-anchored sample |
| ERP & Digital Mfg | [Routing integrity](dashboards/cases/routing-integrity/README.md) | Which item families have missing or duplicate operations? | Operation-count & clean-routing rate aggregation; summary grain |
| ERP & Digital Mfg | [Document automation controls](dashboards/cases/document-automation/README.md) | How much prep effort could controlled automation avoid? | Paired manual vs assisted time & exception rate; simulated timings |
| **Supply Chain & Planning** ([Priority 3](docs/role-map.md#priority-3--supply-chain-analytics--systems--strategy)) | [Inventory eligibility & shared-pool allocation](dashboards/cases/inventory-allocation/README.md) | Which requirements face shortage and how does shared-pool reassignment help? | **Legacy 144-row baseline + 180-order augmenting-path solver**; integer qty, no cost/ERP execution |
| Supply Chain & Planning | [Supplier delivery & quality](dashboards/cases/supplier-performance/README.md) | Which supplier groups need corrective or contingency action? | Exact-OTIF & lot acceptance ratios on received lines; omits open PO aging |
| Supply Chain & Planning | [Capacity & backlog scenarios](dashboards/cases/capacity-backlog/README.md) | Which work centers overload under regular vs flex capacity? | Regular vs +8h flex load buckets; not finite scheduling |
| **BI & Analytics** ([Supporting](docs/role-map.md#supporting--selective-role-families)) | [Commercial pricing intelligence](dashboards/cases/pricing-intelligence/README.md) | How do volume-weighted prices and margins differ by category? | Revenue-weighted price & margin %; omits full price-volume-mix bridge |
| BI & Analytics | [Lead-time heuristic & holdout](dashboards/cases/lead-time-validation/README.md) | How does a load heuristic compare to a constant baseline? | Fixed error dashboard + separate `96/48` chronological OLS Python holdout |
| BI & Analytics | [Executive performance](dashboards/cases/executive-performance/README.md) | Where should leadership focus weekly operational review? | Multi-KPI operational scorecard; illustrative weights, no enterprise ledger |

---

## 4. Explore by hiring question

- **Can he understand the operation?** [Career progression and domain expertise](docs/career-progression.md)
- **Can he build and explain the analysis?** [Skills evidence matrix](docs/evidence-matrix.md) and [architecture patterns](docs/architecture-patterns.md)
- **Which roles does this evidence fit?** [Project-to-role competency map](docs/role-map.md)
- **What is the full inventory and current status?** [Complete project catalog](docs/project-catalog.md) and [Project status](docs/project-status.md)
- **How are claims verified?** [Candidate validation record](dashboards/VALIDATION.md) · [Impact summary](docs/impact-summary.md)

[Resume bullet library](docs/resume-bullet-library.md) · [Interview stories](docs/star-story-library.md) · [GitHub profile](https://github.com/meverhart913)

---

## Applied toolkit & scope boundaries

- **Demonstrated in repository:** SQL (SQLite-compatible analytical queries), Python (scenario planner, chronological holdout, SQL/KPI verification), JavaScript/HTML/CSS (interactive suite & shared-pool augmenting-path solver), and Excel/VBA/Power Query/SAP/C#/.NET/WPF documented in project narratives.
- **Not claimed as verified repo artifacts:** Native Power BI (`.pbix`) or Tableau (`.twbx`) workbooks and R deliverables are not included in this repository (Power BI/Tableau/R appear in career materials only).

## Evidence and confidentiality

This portfolio presents real career work through generalized narratives and independently authored synthetic examples. Historical outcomes are documented in private career records; exact employer metrics are withheld. Synthetic demonstrations are explicitly labeled and are not evidence of production deployment or realized employer savings.

No employer source code, production data, customer or supplier identifiers, proprietary technical rules, or internal infrastructure are included. [Read the evidence and confidentiality standard](docs/data-and-confidentiality.md).
