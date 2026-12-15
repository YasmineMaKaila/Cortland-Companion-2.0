"""Click through every role, tab and page of a built Companion and fail on any JavaScript error.

  python3 tests/test_roles.py                       tests dist/cortland-companion.html
  python3 tests/test_roles.py dist/cortland-companion-full.html

Needs: pip install playwright && playwright install chromium
"""
import asyncio, os, sys
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TARGET = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist', 'cortland-companion.html'))

# Buttons inside pages that switch views: map lenses, Units views, Down to the Details sections, Legacy toggles
SWITCHES = ['[data-cm="lens"]', '[data-uv]', '[data-dtv]', '#lgRoot [data-lgv]']


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={'width': 1440, 'height': 1000})
        errors = []
        page.on('pageerror', lambda e: errors.append(f'{state["where"]}: {e}'))
        state = {'where': 'load'}
        await page.goto('file://' + TARGET)
        await page.wait_for_timeout(2500)
        roles = await page.eval_on_selector_all('#role option', 'els => els.map(e => e.textContent)')
        visits = 0
        for role in roles:
            await page.select_option('#role', label=role)
            await page.wait_for_timeout(100)
            tabs = await page.eval_on_selector_all('#tabs [data-tab]', 'els => els.map(e => e.dataset.tab)')
            for tab in tabs:
                state['where'] = f'{role} / {tab}'
                await page.click(f'#tabs [data-tab="{tab}"]')
                await page.wait_for_timeout(2500 if tab == 'fac' else 80)
                pages = await page.eval_on_selector_all('.pagelist [data-page]', 'els => els.map(e => e.dataset.page)')
                for name in dict.fromkeys(pages):
                    state['where'] = f'{role} / {tab} / {name}'
                    await page.click(f'.pagelist [data-page="{name}"] >> nth=0')
                    await page.wait_for_timeout(600 if tab == 'fac' else 60)
                    visits += 1
                    for sel in SWITCHES:
                        n = await page.locator(sel).count()
                        for i in range(min(n, 6)):
                            loc = page.locator(sel).nth(i)
                            if await loc.is_visible() and await loc.is_enabled():
                                await loc.click()
                                await page.wait_for_timeout(40)
            print(f'ok  {role}: {", ".join(tabs)}')
        await browser.close()
        print(f'\n{len(roles)} roles, {visits} page visits, {len(errors)} errors')
        for e in errors[:30]:
            print('  ERROR', e)
        sys.exit(1 if errors else 0)


asyncio.run(main())
