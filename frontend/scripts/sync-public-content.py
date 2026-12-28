"""Export validated committed CMS content into the public frontend bundle.

Run from any working directory. The public snapshot keeps primary portfolio
pages usable even if the hosted API or CMS is unavailable.
"""
from pathlib import Path
import json
import sys
root=Path(__file__).resolve().parents[2]
sys.path.insert(0, str(root / "backend"))
from content_loader import registry
registry.load_all()
site=registry.site()
# Contact phone is not required in the website bundle.
site["contact"]["phone"]=None
collections={c:registry.list(c) for c in registry.collections()}
collections["experience"].sort(key=lambda x:(bool(x.get("end")), x["role"]))
collections["domains"].sort(key=lambda d:({"artificial-intelligence":0,"software-engineering":1}.get(d["slug"],2),d["name"]))
collections["timeline"].sort(key=lambda x:x["date"],reverse=True)
target=root/"frontend/src/content/publicSnapshot.json"
target.write_text(json.dumps({"site":site,"collections":collections},indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
print(f"Updated public snapshot: {target.relative_to(root)}")
