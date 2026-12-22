# Calculele din verificare.py pe seturile de clipuri primite la intrare; folosit de paritate.test.mjs.
import importlib.util
import json
import sys

spec = importlib.util.spec_from_file_location("verificare", sys.argv[1])
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)

out = []
for case in json.load(sys.stdin):
    clips = case["clips"]
    stats = v.filter_stats(clips)
    pros = v.prospective(clips)
    props = v.compute_props(stats, case["weights"], case["calibration"], case["date"], pros)
    out.append({"stats": stats, "props": props, "pros": pros})
print(json.dumps(out, ensure_ascii=False))
