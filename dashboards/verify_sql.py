"""Run all 12 SQL analyses against the published synthetic CSV fixtures with SQLite."""
import csv
import json
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def main():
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
            statements = [s for s in (folder / "analysis.sql").read_text().split(";") if s.strip()]
            aggregate = db.execute(statements[0]).fetchall()
            buckets = db.execute(statements[1]).fetchall()
            assert len(rows) == 144 and len(aggregate) == 1 and len(buckets) == 36
            assert all(v is not None for v in aggregate[0])
            print(folder.name, json.dumps(aggregate[0]))
            passed += 1
    print(f"{passed} SQL cases executed")

if __name__ == "__main__":
    main()
