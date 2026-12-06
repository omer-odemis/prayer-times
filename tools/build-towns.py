"""Trim GeoNames cities15000.txt (CC BY 4.0, download.geonames.org/export/dump) to the preview's town list.
Usage: python -I tools/build-towns.py <cities15000.txt> preview/towns.txt
Output lines: name<TAB>lat<TAB>lon<TAB>label  (label = state code in the US, else country code)."""
import sys

src, out = sys.argv[1], sys.argv[2]
rows = []
with open(src, encoding="utf-8") as f:
    for line in f:
        c = line.rstrip("\n").split("\t")
        name, lat, lon, cc, admin1 = c[1], float(c[4]), float(c[5]), c[8], c[10]
        label = admin1 if cc == "US" and admin1 else cc
        rows.append(f"{name}\t{lat:.2f}\t{lon:.2f}\t{label}")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(rows) + "\n")
print(len(rows), "towns")
