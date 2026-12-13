# Candidate validation record

Baseline main: f1ebec8f8f88ef51917eb1ad3047a28825b5e725. Builder: Kairos. All datasets synthetic. This record is not independent acceptance.

## Executed

90 deterministic checks passed in the JavaScript build environment using the same metric/filter/CSV implementations embedded in the published model, generated rows, and case invariants. CSV checks here covered generated row count; exact file readback is a separate publication check. Tests were not run in Node, SQLite or a browser in this environment.

- PASS — quality-yield record count and uniqueness
- PASS — quality-yield finite numeric fields
- PASS — quality-yield group/period filter
- PASS — quality-yield valid all KPI results
- PASS — quality-yield bounded percentage KPIs excluding load
- PASS — quality-yield CSV row count
- PASS — equipment-effectiveness record count and uniqueness
- PASS — equipment-effectiveness finite numeric fields
- PASS — equipment-effectiveness group/period filter
- PASS — equipment-effectiveness valid all KPI results
- PASS — equipment-effectiveness bounded percentage KPIs excluding load
- PASS — equipment-effectiveness CSV row count
- PASS — flow-bottlenecks record count and uniqueness
- PASS — flow-bottlenecks finite numeric fields
- PASS — flow-bottlenecks group/period filter
- PASS — flow-bottlenecks valid all KPI results
- PASS — flow-bottlenecks bounded percentage KPIs excluding load
- PASS — flow-bottlenecks CSV row count
- PASS — erp-reconciliation record count and uniqueness
- PASS — erp-reconciliation finite numeric fields
- PASS — erp-reconciliation group/period filter
- PASS — erp-reconciliation valid all KPI results
- PASS — erp-reconciliation bounded percentage KPIs excluding load
- PASS — erp-reconciliation CSV row count
- PASS — routing-integrity record count and uniqueness
- PASS — routing-integrity finite numeric fields
- PASS — routing-integrity group/period filter
- PASS — routing-integrity valid all KPI results
- PASS — routing-integrity bounded percentage KPIs excluding load
- PASS — routing-integrity CSV row count
- PASS — document-automation record count and uniqueness
- PASS — document-automation finite numeric fields
- PASS — document-automation group/period filter
- PASS — document-automation valid all KPI results
- PASS — document-automation bounded percentage KPIs excluding load
- PASS — document-automation CSV row count
- PASS — inventory-allocation record count and uniqueness
- PASS — inventory-allocation finite numeric fields
- PASS — inventory-allocation group/period filter
- PASS — inventory-allocation valid all KPI results
- PASS — inventory-allocation bounded percentage KPIs excluding load
- PASS — inventory-allocation CSV row count
- PASS — supplier-performance record count and uniqueness
- PASS — supplier-performance finite numeric fields
- PASS — supplier-performance group/period filter
- PASS — supplier-performance valid all KPI results
- PASS — supplier-performance bounded percentage KPIs excluding load
- PASS — supplier-performance CSV row count
- PASS — capacity-backlog record count and uniqueness
- PASS — capacity-backlog finite numeric fields
- PASS — capacity-backlog group/period filter
- PASS — capacity-backlog valid all KPI results
- PASS — capacity-backlog bounded percentage KPIs excluding load
- PASS — capacity-backlog CSV row count
- PASS — pricing-intelligence record count and uniqueness
- PASS — pricing-intelligence finite numeric fields
- PASS — pricing-intelligence group/period filter
- PASS — pricing-intelligence valid all KPI results
- PASS — pricing-intelligence bounded percentage KPIs excluding load
- PASS — pricing-intelligence CSV row count
- PASS — lead-time-validation record count and uniqueness
- PASS — lead-time-validation finite numeric fields
- PASS — lead-time-validation group/period filter
- PASS — lead-time-validation valid all KPI results
- PASS — lead-time-validation bounded percentage KPIs excluding load
- PASS — lead-time-validation CSV row count
- PASS — executive-performance record count and uniqueness
- PASS — executive-performance finite numeric fields
- PASS — executive-performance group/period filter
- PASS — executive-performance valid all KPI results
- PASS — executive-performance bounded percentage KPIs excluding load
- PASS — executive-performance CSV row count
- PASS — ratio of sums rather than average percentages
- PASS — zero denominator
- PASS — signed totals
- PASS — empty selection total
- PASS — all 12 distinct cases
- PASS — each track 3 cases
- PASS — quality-yield business identity
- PASS — equipment-effectiveness business identity
- PASS — flow-bottlenecks business identity
- PASS — erp-reconciliation business identity
- PASS — routing-integrity business identity
- PASS — document-automation business identity
- PASS — inventory-allocation business identity
- PASS — supplier-performance business identity
- PASS — capacity-backlog business identity
- PASS — pricing-intelligence business identity
- PASS — lead-time-validation business identity
- PASS — executive-performance business identity

## Outstanding gates

- Execute published Node tests and SQLite verification, and reconcile SQL KPI outputs against dashboard KPIs.
- Run browser smoke tests on all 12 routes, filters, resets, exports, mobile layout, keyboard access, no external network dependencies.
- Independent review of evidence boundaries, confidentiality, model assumptions, visual accessibility and hiring-manager usefulness.
- Integrate approved corrections through a reviewed PR. No claim of employer impact or native BI tooling. No hosting/merge authorized by this record.

## Remote readback and correction

At commit 97d290a4c0d4bdbedb7d5a1bd0a1d9c63a9e738a, all 46 intended changed paths were present; the data bundle was read back and parsed (12 cases, 1,728 rows). Found a semicolon inside the first SQL comment that could break the original naive Python statement splitter; corrected the splitter and added independently calculated reference KPI values from the exact remote data bundle (48 overall and 1,728 group-period KPI values). A broad remote content readback attempt exceeded the connector's per-call operation limit; do not claim full content parity. A direct attempt to access the public remote from the local test container failed DNS resolution. Node/SQLite/browser execution remains outstanding. The checked-in CSV files are the reproducible fixture inputs; the initial generator is not committed, so the seed is provenance only, not a regeneration guarantee.
