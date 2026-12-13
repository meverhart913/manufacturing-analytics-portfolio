"""Reconcile all published SQL KPIs to independently calculated reference values."""
import csv
import json
import math
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def equal(got, wanted):
    if len(got) != len(wanted):
        return False
    return all(math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)
               if isinstance(a, (float, int)) and isinstance(b, (float, int))
               else a == b for a, b in zip(got, wanted))

def main():
    expected = json.loads((ROOT / "expected.json").read_text())
    passed = 0
    for folder in sorted((ROOT / "cases").iterdir()):
        with (folder / "data.csv").open(newline="", encoding="utf-8") as stream:
            reader = csv.DictReader(stream)
            rows = list(reader)
            fields = reader.fieldnames
        with sqlite3.connect(":memory:") as db:
            defs = ", ".join('"' + f + '" ' + ('TEXT' if f in ('id','month','group','defect') else 'REAL') for f in fields)
            db.execute("CREATE TABLE observations (" + defs + ")")
            db.executemany("INSERT INTO observations VALUES (" + ",".join("?" for _ in fields) + ")", [[r[f] for f in fields] for r in rows])
            raw = (folder / "analysis.sql").read_text()
            statements = []
            pending = ""
            for char in raw:
                pending += char
                if char == ";" and sqlite3.complete_statement(pending):
                    statements.append(pending)
                    pending = ""
            assert not pending.strip(), "unexpected trailing SQL"
            assert len(statements) == 2
            aggregate = db.execute(statements[0]).fetchall()
            buckets = db.execute(statements[1]).fetchall()
            target = expected[folder.name]
            assert len(rows) == 144 and len(aggregate) == 1 and len(buckets) == 36
            assert equal(aggregate[0], target["overall"]), folder.name
            assert all(equal(a, b) for a, b in zip(buckets, target["buckets"])), folder.name
            print("PASS", folder.name, json.dumps(aggregate[0]))
            passed += 1
    assert passed == len(expected) == 12
    print(f"{passed} SQL cases reconciled (48 overall KPIs and 1,728 group-period KPIs)")

if __name__ == "__main__":
    main()
