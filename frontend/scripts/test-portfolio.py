from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
class SPA(SimpleHTTPRequestHandler):
 def do_GET(self):
  if not Path(self.translate_path(self.path)).exists(): self.path="/index.html"
  return super().do_GET()
 def log_message(self,*args): pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SPA,directory=str(Path(__file__).resolve().parents[1] / "build")))
Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}"
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"),args=["--no-sandbox"])
 for name,viewport in [("desktop",{"width":1440,"height":960}),("mobile",{"width":390,"height":844}),("small",{"width":320,"height":760})]:
  ctx=browser.new_context(viewport=viewport,device_scale_factor=1,reduced_motion="reduce")
  ctx.route("https://api.harshiljain.online/**",lambda route:route.abort())
  page=ctx.new_page(); errors=[]
  page.on("pageerror",lambda error:errors.append(str(error)))
  page.goto(url,wait_until="networkidle")
  expect(page.get_by_role("heading",name="Harshil Jain.")).to_be_visible()
  expect(page.get_by_text("270+",exact=True)).to_be_visible()
  expect(page.get_by_role("img",name="Harshil Jain",exact=True)).to_have_count(0)
  expect(page.locator(".portfolio-panel-graphic svg")).to_be_visible()
  expect(page.get_by_text("Bug2Brief",exact=True).first).to_be_visible()
  assert page.evaluate("document.getElementById('app-scroll').scrollWidth <= document.getElementById('app-scroll').clientWidth + 1"),("overflow",name)
  page.screenshot(path=f"/tmp/port-{name}-dark.png",full_page=False)
  page.get_by_role("button",name="Switch to light theme").click()
  assert page.locator("html").get_attribute("data-theme")=="light"
  page.screenshot(path=f"/tmp/port-{name}-light.png",full_page=False)
  if name=="mobile":
   page.get_by_role("button",name="Open menu").click()
   expect(page.locator("#portfolio-mobile-menu").get_by_role("link",name="Work")).to_be_visible()
   page.locator("#portfolio-mobile-menu").get_by_role("link",name="Work").click()
  else:
   page.get_by_role("link",name="Explore my work").click()
  expect(page.get_by_role("heading",name="Selected projects")).to_be_visible()
  expect(page.get_by_role("heading",name="Bug2Brief",exact=True)).to_be_visible()
  page.get_by_role("textbox",name="Search projects").fill("nonexistent")
  expect(page.get_by_text("No matching projects.")).to_be_visible()
  page.get_by_role("button",name="Clear filters").click()
  page.get_by_role("link",name="Case study").click()
  expect(page.get_by_role("heading",name="Bug2Brief",exact=True)).to_be_visible()
  expect(page.get_by_role("heading",name="My role")).to_be_visible()
  assert "Claude generated most of the code" in page.locator("main").inner_text()
  page.get_by_role("button",name="Search portfolio").click()
  page.get_by_role("textbox",name="Search everything").fill("Bug2Brief")
  expect(page.get_by_role("button",name="project Bug2Brief",exact=False)).to_be_visible()
  page.get_by_role("button",name="Close search").click()
  for path,heading in [("/resume","Harshil Jain"),("/about","A little about me"),("/education","Education"),("/experience","Experience"),("/developer","Technical details"),("/contact","Let’s connect")]:
   page.goto(url+path,wait_until="networkidle")
   expect(page.get_by_role("heading",name=heading,exact=True).first).to_be_visible()
   if path in ["/about","/contact"]:
    portrait=page.get_by_role("img",name="Harshil Jain",exact=True)
    expect(portrait).to_be_visible()
    assert portrait.evaluate("(img) => img.complete && img.naturalWidth > 0")
   assert page.evaluate("document.getElementById('app-scroll').scrollWidth <= document.getElementById('app-scroll').clientWidth + 1"),("overflow",name,path)
  expect(page.get_by_role("button",name="Open email draft")).to_be_visible()
  expect(page.get_by_role("link",name="Email me")).to_be_visible()
  response=ctx.request.get(url+"/Harshil_Jain_Resume.pdf")
  assert response.status==200 and response.body().startswith(b"%PDF")
  cv=ctx.request.get(url+"/Harshil_Jain_Research_CV.pdf")
  assert cv.status==200 and cv.body().startswith(b"%PDF")
  icon=ctx.request.get(url+"/portfolio-icon-v2.svg")
  assert icon.status==200 and b"<svg" in icon.body()
  assert not errors,(name,errors)
  print(name, "passed: homepage, theme, responsive nav, work, filters, case study, search, résumé, about, education, experience, contact fallback; no page errors")
  ctx.close()
 browser.close()
