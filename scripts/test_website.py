"""Local Edge smoke tests. Start an isolated HTTP server and mock all external requests."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from tempfile import TemporaryDirectory
import os
import re
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / '.preview' / 'v2'
OUTPUT.mkdir(parents=True, exist_ok=True)
WIDTHS = [320,360,390,430,768,820,1024,1366,1440,1920,2560]

class LocalServer(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(page, url):
    page.set_default_timeout(7000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    external = []
    def intercept(route):
        if route.request.url.startswith(('http://127.0.0.1:', 'file:')):
            return route.continue_()
        external.append(route.request.url)
        route.abort()
    page.route('**/*',intercept)
    page.emulate_media(reduced_motion='reduce')
    for lang, name in [('zh-CN','index.html'),('en','en.html')]:
        page.goto(url+name)
        assert page.locator('html').get_attribute('lang') == lang
        assert page.locator('#faq details').count() == 9
        assert not re.search('座位|为什么有些功能|exam seats|seat number|why are some features',page.locator('body').inner_text(),re.I)
        assert page.evaluate('Array.from(document.querySelectorAll(\'a[href^="#"]\')).every(a=>document.getElementById(a.hash.slice(1)))')
        assert page.locator('.feature').count()==7
        assert not errors, errors
        page.locator('.checksum summary').click()
        checksum = page.locator('.checksum code').inner_text()
        assert checksum == page.evaluate('archivedRelease.sha256'), (lang, checksum)
        page.locator('.checksum summary').click()
        page.evaluate('scrollTo(0,0)')
        for width in WIDTHS:
            page.set_viewport_size({'width':width,'height':844 if width<1440 else 970})
            page.wait_for_timeout(60)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (lang,width)
            brand=page.locator('.brand').bounding_box()
            assert brand['x']+brand['width']<=page.locator('.topnav').bounding_box()['x'],(lang,width)
            if width in [390,1366,1440]:
                page.screenshot(path=OUTPUT/f'{lang}-{width}.png')
        page.set_viewport_size({'width':1440,'height':950})
        assert page.locator('.contents').is_visible()
        page.locator('.phone.center').click()
        assert page.locator('dialog').is_visible()
        page.keyboard.press('ArrowRight')
        assert page.locator('dialog img').get_attribute('src').endswith('grades.webp')
        page.locator('.zoom').click()
        assert page.locator('.viewport.zoomed').count()==1
        page.keyboard.press('Escape')
        assert page.locator('.center').evaluate('a=>a===document.activeElement')
        seen=set()
        for panel in page.locator('.feature').all():
            choices=panel.locator('.choices a')
            for choice in choices.all():
                choice.click()
                href=choice.get_attribute('href')
                seen.add(href)
                image=panel.locator('.screen img')
                image.scroll_into_view_if_needed()
                image.evaluate('i=>i.decode()')
                assert image.evaluate('i=>i.naturalWidth===1440 && i.naturalHeight===3200')
                assert image.get_attribute('src').endswith(href)
                assert choice.get_attribute('data-note')==panel.locator('.note').inner_text()
                assert choice.get_attribute('aria-current')=='true'
            panel.locator('figure .next').click()
            assert choices.first.get_attribute('aria-current')=='true'
            panel.locator('.screen').click()
            page.locator('dialog .next').click()
            assert page.locator('dialog img').get_attribute('src').endswith(choices.nth(1).get_attribute('href'))
            page.locator('.close').click()
        assert len(seen)==20
        exams = page.locator('#exams')
        exams.scroll_into_view_if_needed()
        exams.locator('.companion img').evaluate('i=>i.decode()')
        assert exams.locator('.companion').is_visible()
        exams.screenshot(path=OUTPUT/f'{lang}-exams.png')
        grade = page.locator('#grades .screen')
        box = grade.bounding_box()
        grade.click(position={'x':box['width']*.33,'y':box['height']*.23})
        assert grade.get_attribute('href').endswith('grade-detail.webp')
        grade.click(position={'x':box['width']*.76,'y':box['height']*.60})
        assert grade.get_attribute('href').endswith('grades.webp')
        page.locator('#faq summary').first.click()
        assert page.locator('#faq details[open]').count()==1
        page.set_viewport_size({'width':390,'height':844})
        page.locator('.menu').click()
        page.locator('.contents [href="#academic"]').click()
        page.wait_for_selector('.floating:visible')
        assert not page.locator('.contents').is_visible()
        for width in [320,360,390]:
            page.set_viewport_size({'width':width,'height':844})
            page.locator('#academic').evaluate('s=>s.scrollIntoView()')
            page.wait_for_selector('.floating:visible')
            assert page.evaluate('''() => {
                const rect = s => document.querySelector(s).getBoundingClientRect();
                return rect('.brand').right <= rect('.topnav').left && rect('.topnav').right <= innerWidth
                    && rect('.floating').bottom <= rect('.topbar').bottom && rect('.topbar').height < 70;
            }'''), (lang,width,'mobile navigation')
        page.locator('#academic .choices a').last.click()
        page.locator('#academic .screen img').evaluate('i=>i.decode()')
        page.screenshot(path=OUTPUT/f'{lang}-academic.png')
        page.locator('.floating').click()
        page.wait_for_selector('.floating',state='hidden')
        page.screenshot(path=OUTPUT/f'{lang}-download.png')
        page.locator('.language-link').click()
        page.wait_for_function('scrollY<1')
        assert page.locator('html').get_attribute('lang')!=lang
    assert not external,external
    for file in ['index.html','en.html']:
        page.goto((ROOT/'docs'/file).as_uri())
        page.locator('.language-link').click()
        assert page.url.endswith('#top') and file not in page.url
    page.goto(url)
    canvas = page.locator('canvas')
    static=canvas.evaluate('c=>c.toDataURL()')
    page.wait_for_timeout(150)
    assert canvas.evaluate('c=>c.toDataURL()')==static
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_timeout(250)
    assert canvas.evaluate('c=>c.toDataURL()')!=static
    # Chromium touch events pass through the browser's real pointer handling.
    page.emulate_media(reduced_motion='reduce')
    cdp=page.context.new_cdp_session(page)
    def touch(action,*coords):
        cdp.send('Input.dispatchTouchEvent',dict(type='touch'+action,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(coords)]))
    panel=page.locator('#features')
    panel.locator('figure').evaluate('f=>f.scrollIntoView({block:"center"})')
    screen = panel.locator('.screen')
    screen.focus()
    page.keyboard.press('Enter')
    page.wait_for_selector('dialog[open]')
    page.keyboard.press('Escape')
    page.wait_for_selector('dialog',state='hidden')
    # 连续快速滑动后直接轻触，不能依赖 Chromium 合成 click。
    for n, filename in enumerate(['schedule-detail.webp','settings.webp','schedule.webp','schedule-detail.webp']):
        touch('Start',(250,400))
        touch('Move',(140,400))
        touch('End')
        page.wait_for_function('file => document.querySelector("#features .screen").href.endsWith(file)',arg=filename)
        touch('Start',(195,420))
        touch('End')
        page.wait_for_selector('dialog[open]')
        assert page.locator('dialog img').get_attribute('src').endswith(filename)
        page.locator('dialog img').evaluate('i=>i.decode()')
        if n < 3:
            page.keyboard.press('Escape')
            page.wait_for_selector('dialog',state='hidden')
    touch('Start',(165,380),(225,380))
    touch('Move',(110,380),(280,380))
    page.wait_for_selector('.zoomed')
    touch('End')
    page.locator('.zoom').click()
    page.locator('.viewport img').dblclick()
    assert page.locator('.zoomed').count()==1
    page.keyboard.press('Escape')
    assert not errors,errors
    # No real GitHub requests or APK downloads during tests.
    release=page.evaluate('archivedRelease')
    fallback=page.locator('[data-apk]').first.get_attribute('href')
    direct=fallback.replace('/latest','/download/'+release['version']+'/test.apk')
    for case in ['match','bad-hash','unavailable','foreign-url']:
        page.goto(url)
        external.clear()
        def api(route):
            if case=='unavailable':
                return route.abort()
            asset=dict(state='uploaded',name='test.apk',size=release['size'],digest='sha256:'+('bad' if case=='bad-hash' else release['sha256']),browser_download_url=direct if case!='foreign-url' else 'https://example.org/test.apk')
            route.fulfill(json=dict(tag_name=release['version'],assets=[asset]),headers={'Access-Control-Allow-Origin':'*'})
        page.route('https://api.github.com/**',api,times=1)
        page.locator('[data-apk]').first.click()
        page.wait_for_timeout(350)
        assert external==[direct if case=='match' else fallback],(case,external)
    print('PASS',WIDTHS,'2 languages, 20 images, HTTP + file, touch gestures, 4 release cases')


with TemporaryDirectory(dir=OUTPUT) as temp, ThreadingHTTPServer(('127.0.0.1',0),partial(LocalServer,directory=str(ROOT/'docs'))) as server:
    for key in ['TEMP', 'TMP', 'TMPDIR']:
        os.environ[key] = temp
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch_persistent_context(
                user_data_dir=Path(temp)/'browser', channel=os.environ.get('BROWSER_CHANNEL','msedge'),
                headless=True, has_touch=True, env={**os.environ, 'LOCALAPPDATA':temp, 'APPDATA':temp},
                args=['--disable-background-networking','--disable-crash-reporter'])
            try:
                exercise(browser.pages[0],f'http://127.0.0.1:{server.server_port}/')
            finally:
                browser.close()
    finally:
        server.shutdown()
