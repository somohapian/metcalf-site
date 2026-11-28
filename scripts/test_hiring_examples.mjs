// Run with the same Playwright installation used by print_field_guide.mjs.
// Install the WebKit browser (npx playwright install webkit), then run
// node scripts/test_hiring_examples.mjs. The browser stays on local fixtures.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const {webkit} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'http://role-guide.test';
const guides = [
  ['/hire-without-a-placement-fee', 'Service dispatcher', 'What job are you actually asking someone to do?'],
  ['/hire-a-bookkeeper', 'Bookkeeper', 'Which parts of the books will this person own?'],
  ['/hire-a-b2b-sales-representative', 'B2B sales representative', 'What will the sales rep actually own?'],
  ['/hire-a-maintenance-technician', 'Maintenance technician', 'Which equipment and shift need coverage?'],
  ['/hire-a-manufacturing-engineer', 'Manufacturing engineer', 'What problem will the engineer own?']
];

async function localFiles(route) {
  const url = new URL(route.request().url());
  if (url.origin !== origin) return route.abort();
  const file = guides.some(([slug]) => slug === url.pathname) ? url.pathname + '.html' : url.pathname;
  const types = {'.html':'text/html', '.css':'text/css', '.js':'application/javascript'};
  if (!types[path.extname(file)]) return route.fulfill({status: 404, body: ''});
  const body = await readFile(path.join(root, file));
  return route.fulfill({contentType: types[path.extname(file)], body});
}

const browser = await webkit.launch();
try {
  for (const width of [935,390]) {
    const context = await browser.newContext({viewport:{width,height:800},hasTouch:width===390});
    await context.route('**/*', localFiles);
    const page = await context.newPage();
    await page.goto(origin + guides[0][0]);
    const select = page.getByRole('combobox', {name:'Example role'});
    for (const [slug, role, question] of [...guides.slice(1), guides[0]]) {
      await Promise.all([page.waitForURL(origin + slug), select.selectOption({label:role})]);
      assert.equal(await select.inputValue(),slug);
      assert.equal(await page.locator('article h2').first().innerText(),question);
      assert.equal(await page.locator('.hiring-examples a[aria-current=page]').textContent(),role);
    }
    await page.goBack();
    assert.equal(await select.inputValue(),guides[4][0]);
    await page.goForward();
    assert.equal(await select.inputValue(),guides[0][0]);
    await context.close();
  }

  const context = await browser.newContext({javaScriptEnabled:false});
  await context.route('**/*',localFiles);
  const page = await context.newPage();
  await page.goto(origin + guides[0][0]);
  await page.locator('.hiring-examples summary').click();
  const links = page.locator('.hiring-examples a');
  assert.equal(await links.count(),guides.length);
  await links.filter({hasText:'Bookkeeper'}).click();
  assert.equal(new URL(page.url()).pathname,guides[1][0]);
  assert.equal(await page.locator('article h2').first().innerText(),guides[1][2]);
  console.log('Passed WebKit desktop and phone selection, role-specific article copy, Back/Forward and native HTML fallback.');
} finally {
  await browser.close();
}
