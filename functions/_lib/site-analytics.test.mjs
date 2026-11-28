import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const script = readFileSync(new URL('../../assets/site-analytics.js', import.meta.url), 'utf8');

function visit(path = '/source', referrer = '', options = {}) {
  const base = 'https://metcalfsearch.com';
  const location = new URL(options.actual || path, base);
  const handlers = {};
  const window = {navigator: options.privacy || {}};
  const document = {
    referrer, querySelector: () => ({href: new URL(path, base).href}), createElement: () => ({}),
    head: {appendChild() {}}, addEventListener: (type, handler) => { handlers[type] = handler; }
  };
  runInNewContext(script, {window, document, location, URL, URLSearchParams});
  function click(href, place = '', kind = 'click', button = 0, defaultPrevented = false) {
    const link = {href: new URL(href, location).href, closest: selector => selector === place ? link : null};
    handlers[kind]?.({type: kind, button, defaultPrevented, target: {closest: selector => selector === 'a[href]' ? link : null}});
  }
  function commands(name) { return Array.from(window.dataLayer || [], args => [...args]).filter(cmd => cmd[0] === name); }
  return {click, commands, handlers, events: () => commands('event').map(cmd => ({name: cmd[1], ...cmd[2]}))};
}

test('guide, worksheet, pricing, selector and cross-site clicks carry bounded route context', () => {
  const page = visit('/source', 'https://metcalfsearch.com/hire-a-bookkeeper?private=person');
  assert.equal(page.commands('config')[0][2].page_referrer, 'https://metcalfsearch.com/hire-a-bookkeeper');
  page.click('/hire-a-bookkeeper?private=applicant#private');
  page.click('/hiring-cost-worksheet', 'footer');
  page.click('/#tiers', '.topnav');
  page.click('/recruiting-partner-plus#checkout', '#tier-quiz');
  page.click('https://apply.ms/help/samples/scorecard/?ms_source=google&private=name#secret', '', 'auxclick', 1);
  page.click('https://apply.ms/?_gl=private#free');
  const events = page.events();
  assert.deepEqual(events.map(e => [e.navigation_type, e.destination_path, e.link_placement]), [
    ['guide','/hire-a-bookkeeper','content'], ['worksheet','/hiring-cost-worksheet','footer'],
    ['plans','/#tiers','navigation'], ['checkout_section','/recruiting-partner-plus#checkout','plan_selector'],
    ['rosie','/help/samples/scorecard/','content'], ['rosie','/#free','content']
  ]);
  for (const e of events) {
    assert.equal(e.name,'marketing_navigation');
    assert.equal(e.origin_path,'/source');
    assert.equal(e.send_to,'G-0R74SX6WZX');
    assert.equal(e.link_url,'https://' + e.destination_site + e.destination_path);
    assert.equal(e.link_domain,e.destination_site);
  }
  assert.equal(page.commands('config').length,1);
  assert.doesNotMatch(JSON.stringify(events),/applicant|private|ms_source|_gl|secret/);
});

test('only meaningful local sections, public assets and official contact methods count', () => {
  const page = visit('/contact');
  for (const u of ['#main-content','#private','/contact?test','https://apply.ms/company-name','/private/seat',
    'https://apply.ms.evil.example/help/','https://user@apply.ms/help/','https://external.example/',
    'mailto:private@example.test','tel:+15550123456']) page.click(u);
  page.click('/source','','auxclick',2);
  page.click('/source','','click',0,true);
  page.click('#contact');
  page.click('mailto:info@metcalfsearch.com?subject=private');
  page.click('tel:+16144346646');
  page.click('/interview-worksheet.pdf?private');
  const events = page.events();
  assert.deepEqual(events.map(e=>e.navigation_type),['contact','email','phone','resource']);
  assert.ok(!events[1].link_url && !events[2].link_url);
  assert.doesNotMatch(JSON.stringify(events),/private|\d{10}|@/);
  const repeated = visit('/contact','',{actual:'/contact#contact'});
  repeated.click('#contact');
  assert.equal(repeated.events().length,0);
});

test('private routes and existing privacy preferences produce no destination events', () => {
  for (const path of ['/onboarding/','/404']) {
    const page=visit(path);page.click('/contact');assert.equal(page.events().length,0);
  }
  for (const privacy of [{globalPrivacyControl:true},{doNotTrack:'1'}]) {
    const page=visit('/source','',{privacy});page.click('/contact');assert.deepEqual(page.commands('config'),[]);
  }
  assert.equal(visit('/source','https://metcalfsearch.com/private/secret?person=1').commands('config')[0][2].page_referrer,'https://metcalfsearch.com/');
  assert.equal(visit('/source','https://example.test/private').commands('config')[0][2].page_referrer,'https://example.test/');
});


test('worksheet print intent excludes field data and candidate pages stay separately classifiable', () => {
  const page = visit('/hiring-cost-worksheet');
  assert.equal(page.commands('config')[0][2].content_group, 'employer_marketing');
  page.handlers.click({type: 'click', button: 0, target: {closest: selector => selector === '#cost-print' ? {} : null}});
  assert.deepEqual(page.events(), [{name: 'worksheet_print_request', send_to: 'G-0R74SX6WZX', origin_path: '/hiring-cost-worksheet'}]);
  const candidates = visit('/candidates');
  assert.equal(candidates.commands('config')[0][2].content_group, 'candidate_information');
  page.click('/candidates');
  assert.equal(page.events()[1].navigation_type,'candidate_information');
});
