#!/usr/bin/env python3
"""Mobile layout smoke (360x800, isMobile, hasTouch, dpr 2) for every root *.html.

  ~/.venv/playwright/bin/python tests/smoke_mobile_layout.py
  ~/.venv/playwright/bin/python tests/smoke_mobile_layout.py --url https://space.podlevskikh.com

Per page: scrollWidth <= 362, zero pageerror. index.html start screen: #startbtn fully inside 0..800 without
scrolling, links to every sitemap page (except root), no mouse wording on touch. After start: no visible
"click to start" text, #fb-btn (if in DOM) does not overlap HUD panels, touch buttons do not overlap.
Missing optional elements print SKIP and do not fail. Exit 0 = PASS, 1 = FAIL with violation list.
"""
import argparse
import functools
import glob
import http.server
import os
import re
import socket
import socketserver
import sys
import threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 360, 800
MOUSE_RE = re.compile(r"mouse|мыш", re.I)
START_RE = re.compile(r"click to start|кликните, чтобы начать|нажмите, чтобы начать|click to begin", re.I)
HUD_SELECTORS = ["#hud", "#nav", "#status", "#eventlog"]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", port), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, f"http://127.0.0.1:{port}"


def root_pages():
    return sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, "*.html")))


def sitemap_pages():
    xml = open(os.path.join(ROOT, "sitemap.xml"), encoding="utf8").read()
    out = []
    for loc in re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", xml):
        path = re.sub(r"^https?://[^/]+", "", loc)
        if path not in ("", "/"):
            out.append(path.lstrip("/"))
    return out


BOXES_JS = """(sels) => sels.map(s => [...document.querySelectorAll(s)].map(e => {
  const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
  const vis = r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0;
  return {sel: s, vis, text: (e.innerText || '').trim().slice(0, 40), x: r.left, y: r.top, r: r.right, b: r.bottom};
}))"""


def overlap(a, b):
    return min(a["r"], b["r"]) - max(a["x"], b["x"]) > 1 and min(a["b"], b["b"]) - max(a["y"], b["y"]) > 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", help="base URL instead of the local static server")
    args = ap.parse_args()
    from playwright.sync_api import sync_playwright

    httpd, base = (None, args.url) if args.url else serve()
    base = base.rstrip("/")
    fails = []

    def fail(msg):
        print("  [FAIL]", msg); fails.append(msg)

    def ok(msg):
        print("  [ok]  ", msg)

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            ctx = browser.new_context(viewport={"width": W, "height": H}, is_mobile=True, has_touch=True,
                                      device_scale_factor=2)
            ctx.route(re.compile(r"https?://stats\.podlevskikh\.com/.*"), lambda r: r.abort())
            for f in root_pages():
                page = ctx.new_page()
                errs = []
                page.on("pageerror", lambda e: errs.append(str(e)))
                try:
                    page.goto(f"{base}/{f}", wait_until="load", timeout=45000)
                    page.wait_for_timeout(1200)
                except Exception as e:
                    fail(f"{f}: cannot load ({str(e)[:100]})"); page.close(); continue
                if f == "404.html":
                    pass
                sw = page.evaluate("document.scrollingElement.scrollWidth")
                (ok if sw <= 362 else fail)(f"{f}: scrollWidth={sw} (<=362)" if sw <= 362
                                           else f"{f}: horizontal overflow scrollWidth={sw} > 362")
                (ok if not errs else fail)(f"{f}: 0 pageerror" if not errs else f"{f}: pageerror {errs[0][:160]}")
                if f == "index.html":
                    check_index(page, fail, ok)
                page.close()
            browser.close()
    finally:
        if httpd:
            httpd.shutdown()
    if fails:
        print(f"\nSMOKE MOBILE LAYOUT: FAIL ({len(fails)} violations)")
        for m in fails:
            print("  -", m)
        return 1
    print("\nSMOKE MOBILE LAYOUT: PASS")
    return 0


def check_index(page, fail, ok):
    # ---- start screen ----
    btn = page.query_selector("#startbtn")
    if btn is None:
        fail("index: #startbtn not in DOM"); return
    page.wait_for_timeout(500)
    sy = page.evaluate("window.scrollY")
    bb = btn.bounding_box()
    if bb and bb["y"] >= 0 and bb["y"] + bb["height"] <= H and sy == 0:
        ok(f"index: #startbtn inside viewport (y={bb['y']:.0f}..{bb['y']+bb['height']:.0f})")
    else:
        fail(f"index: #startbtn not fully within 0..{H} without scrolling (bbox={bb}, scrollY={sy})")

    hrefs = page.evaluate("""() => [...document.querySelectorAll('#startscreen a[href], a[href]')].filter(a => {
        const r = a.getBoundingClientRect(), cs = getComputedStyle(a);
        return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' &&
               r.top >= 0 && r.bottom <= %d;
      }).map(a => a.getAttribute('href'))""" % H)
    norm = lambda h: re.sub(r"^https?://[^/]+/", "", h).lstrip("./").split("#")[0].split("?")[0]
    have = {norm(h) for h in hrefs}
    missing = [s for s in sitemap_pages() if s not in have]
    (ok if not missing else fail)("index: start screen links to all sitemap pages" if not missing
                                  else f"index: start screen lacks visible links to: {missing}")

    def rendered_text():
        return page.evaluate("document.querySelector('#startscreen').innerText")
    for label, txt in (("collapsed", rendered_text()),):
        m = MOUSE_RE.search(txt)
        (fail if m else ok)(f"index: start screen ({label}) mentions mouse: {txt[max(0,m.start()-30):m.end()+30]!r}" if m
                            else f"index: start screen ({label}) has no mouse wording")
    page.evaluate("(()=>{const d=document.querySelector('#startdetails'); if(d) d.open=true;})()")
    page.wait_for_timeout(200)
    m = MOUSE_RE.search(rendered_text())
    t = rendered_text()
    (fail if m else ok)(f"index: start screen (details open) mentions mouse: {t[max(0,m.start()-30):m.end()+30]!r}" if m
                        else "index: start screen (details open) has no mouse wording")

    # ---- after start ----
    btn.click(force=True)
    page.wait_for_timeout(2500)
    boxes = page.evaluate(BOXES_JS, ["#startscreen", "#eventlog", "#status", "#overlay", "#crosshair"])
    stale = []
    for e in page.evaluate("""() => [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 || e.id).map(e => {
        const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
        return {id: e.id, cls: e.className && e.className.toString().slice(0,30), tag: e.tagName, text: (e.innerText||'').trim().slice(0,80),
                vis: r.width>0 && r.height>0 && cs.visibility!=='hidden' && cs.display!=='none' && +cs.opacity>0.05}; })"""):
        if e["vis"] and START_RE.search(e["text"]):
            stale.append(f"{e['tag']}#{e['id']}.{e['cls']}: {e['text']!r}")
    (ok if not stale else fail)("index: no visible 'click to start' text after start" if not stale
                                else f"index: start prompt still visible after start: {stale[:3]}")

    huds = [b for grp in page.evaluate(BOXES_JS, HUD_SELECTORS) for b in grp if b["vis"] and b["text"]]
    fb = page.evaluate(BOXES_JS, ["#fb-btn"])[0]
    if not fb:
        print("  [SKIP] index: #fb-btn not in DOM")
    else:
        fbv = [b for b in fb if b["vis"]]
        bad = [(h["sel"]) for h in huds for b in fbv if overlap(b, h)]
        (ok if not bad else fail)("index: #fb-btn does not overlap HUD panels" if not bad
                                  else f"index: #fb-btn overlaps HUD panels {sorted(set(bad))}")

    tb = [b for b in page.evaluate(BOXES_JS, [".tbtn"])[0] if b["vis"]]
    if not tb:
        print("  [SKIP] index: touch buttons (.tbtn) not visible")
    else:
        pairs = [(a["text"], b["text"]) for i, a in enumerate(tb) for b in tb[i + 1:] if overlap(a, b)]
        (ok if not pairs else fail)("index: touch buttons (incl. stop ✖) do not overlap each other" if not pairs
                                    else f"index: touch buttons overlap: {pairs[:5]}")
        stop = [b for b in tb if "✖" in b["text"]]
        for s in stop:
            hit = [h["sel"] for h in huds if overlap(s, h)]
            (ok if not hit else fail)("index: ✖ does not overlap HUD" if not hit else f"index: ✖ overlaps HUD {hit}")


if __name__ == "__main__":
    sys.exit(main())
