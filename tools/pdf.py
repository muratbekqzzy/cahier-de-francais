import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page()
        await pg.goto('file:///home/claude/build/print.html'); await pg.wait_for_timeout(1500)
        await pg.evaluate('document.fonts.ready')
        import base64
        f=base64.b64encode(open('/home/claude/build/node_modules/@fontsource/fraunces/files/fraunces-latin-600-italic.woff2','rb').read()).decode()
        foot=('<style>@font-face{font-family:Fr;font-style:italic;font-weight:600;src:url(data:font/woff2;base64,'+f+')}</style>'
              '<div style="width:100%;padding:0 16mm 0 22mm;-webkit-print-color-adjust:exact"><div style="text-align:right;font:italic 600 7pt Fr,Georgia,serif;color:#dcc6b4;letter-spacing:.02em">'
              '<span class="pageNumber"></span></div></div>')
        await pg.pdf(path='/home/claude/build/cahier-de-francais.pdf',format='A4',print_background=True,display_header_footer=True,header_template='<div></div>',footer_template=foot,margin={'top':'16mm','bottom':'18mm','left':'22mm','right':'16mm'},prefer_css_page_size=False)
        await b.close()
asyncio.run(main())
