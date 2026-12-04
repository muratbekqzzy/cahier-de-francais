import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page()
        await pg.goto('file:///home/claude/build/print.html'); await pg.wait_for_timeout(1500)
        await pg.evaluate('document.fonts.ready')
        foot='<div style="width:100%;font:7.5pt Helvetica,Arial,sans-serif;color:#b39d8a;padding:0 16mm 0 22mm;display:flex;justify-content:space-between"><span>Cahier de français</span><span class="pageNumber"></span></div>'
        await pg.pdf(path='/home/claude/build/cahier-de-francais.pdf',format='A4',print_background=True,display_header_footer=True,header_template='<div></div>',footer_template=foot,margin={'top':'16mm','bottom':'18mm','left':'22mm','right':'16mm'},prefer_css_page_size=False)
        await b.close()
asyncio.run(main())
