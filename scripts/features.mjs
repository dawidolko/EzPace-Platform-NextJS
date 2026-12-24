/* The main features used through the interface, on a desktop and on a phone. */
import { readFileSync } from 'node:fs';

const LINK = '/plan/?race=half&date=2027-04-18&from=10k-50:00&days=4&long=12&day=7';

export async function features({ open, audit, fault, site, desktop, phone }) {
  let count = 0;
  const check = (ok, text) => {
    count += 1;
    if (!ok) fault('features', text);
  };
  const query = (page) => new URL(page.url()).searchParams;
  const typeAt = (page, day) => page.getAttribute(`.calendar [data-day="${day}"]`, 'data-type');
  /** A day with a session and a free day of the same week. */
  const pair = (page) =>
    page.evaluate(() => {
      const row = document.querySelectorAll('.week')[3];
      const day = (node) => Number(node.dataset.day);
      return [
        day(row.querySelector('[data-type]')),
        day([...row.querySelectorAll('.day:not([data-type])')].at(-1)),
      ];
    });
  const radio = (page, inside, name) =>
    page.locator(inside).getByRole('radio', { name, exact: true }).first().check();
  const reload = async (page) => {
    await page.reload();
    await page.waitForTimeout(250);
  };
  /** Away from the edges, where a drag scrolls the page. */
  const middle = (page, day) =>
    page
      .locator(`.calendar [data-day="${day}"]`)
      .evaluate((node) => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const centre = async (page, day) => {
    const box = await page.locator(`.calendar [data-day="${day}"]`).boundingBox();
    return [box.x + box.width / 2, box.y + box.height / 2];
  };

  /* ---- The builder with a mouse and keys ---- */
  let page = await open(LINK, desktop);
  check((await page.textContent('.facts')).includes('1:50:19'), 'prediction of the linked plan');
  const [from, to] = await pair(page);
  const kind = await typeAt(page, from);
  await middle(page, from);
  const [x, y] = await centre(page, from);
  const [tx, ty] = await centre(page, to);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move((x + tx) / 2, y + 4, { steps: 4 });
  check(await page.isVisible('.ghost'), 'the held session follows the mouse');
  await page.mouse.move(tx, ty, { steps: 4 });
  await page.mouse.up();
  check((await typeAt(page, to)) === kind, 'drag with a mouse moves the session');
  check(query(page).get('mv')?.includes(`-${to}`), 'the address holds the move');
  await reload(page);
  check((await typeAt(page, to)) === kind, 'the move survives a reload');
  await page.locator(`.calendar [data-day="${to}"]`).focus();
  await page.keyboard.press('Shift+ArrowLeft');
  check((await typeAt(page, to + 1)) === kind, 'Shift and an arrow move the session');
  await page.getByRole('button', { name: 'Undo' }).first().click();
  check((await typeAt(page, to)) === kind, 'undo returns the session');
  await page.click(`.calendar [data-day="${to}"]`);
  await page.click('.planner__details [aria-label="A week later"]');
  check((await typeAt(page, to - 7)) === kind, 'the button moves by a week');
  await page.click('.planner__details >> text=Mark as done');
  check((await page.textContent('.calendar-top')).includes('1 of'), 'a session is ticked off');
  await page.click('text=Put every session back');
  check(!query(page).has('mv') && (await typeAt(page, from)) === kind, 'moves can be reset');
  await audit(page, 'builder with a session open');

  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.click('text=Add to calendar'),
  ]);
  const ics = readFileSync(await file.path(), 'utf8');
  check(file.suggestedFilename() === 'ezpace-half-2027-04-18.ics', 'name of the calendar file');
  check(ics.includes('DTSTART;VALUE=DATE:20270418'), 'race day is in the calendar file');
  check(ics.split('BEGIN:VEVENT').length > 60, 'every session is in the calendar file');

  /* ---- Questions ---- */
  await page.click('.planner__form [role="combobox"]');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  check((await query(page).get('from')) !== '10k-50:00', 'the select changes the result');
  await page.click('.planner__form .date .select__button');
  await audit(page, 'builder with the calendar popup');
  await page.keyboard.press('PageDown');
  await page.keyboard.press('Enter');
  check(query(page).get('date') === '2027-05-18', 'a date is picked with keys');
  await radio(page, '.planner__form', 'Marathon');
  check(query(page).get('race') === 'marathon', 'the race changes');
  const time = page
    .locator('.planner__form input[type="text"], .planner__form .time input')
    .first();
  await time.fill('9:99:99');
  await time.press('Enter');
  check(await page.isVisible('.planner__form .field__fault'), 'a wrong time is explained');
  await radio(page, 'main', 'Load');
  check((await page.locator('.load__bar').count()) >= 14, 'the load chart has its weeks');
  await audit(page, 'builder, load');
  await radio(page, 'main', 'Paces');
  await audit(page, 'builder, paces');
  await page.click('text=Start again');
  check(!page.url().includes('?'), 'the plan starts again');
  await page.locator('.toast').getByRole('button', { name: 'Undo' }).click();
  check(query(page).get('race') === 'marathon', 'starting again can be undone');

  /* ---- Print, language, theme ---- */
  await page.emulateMedia({ media: 'print' });
  check(await page.isVisible('.paper'), 'print shows the paper plan');
  check(!(await page.isVisible('.planner')), 'print hides the builder');
  await page.emulateMedia({ media: 'screen' });
  await page.goto(site.url + LINK + '&u=mi');
  await page.click('.header .nav__language');
  await page.waitForURL(/kreator-planu/);
  check(query(page).get('u') === 'mi', 'the plan goes along to the other language');
  check((await page.textContent('h1')).includes('biegowego'), 'the Polish page opens');
  await page.click('[aria-label="Włącz ciemny motyw"]');
  check((await page.getAttribute('html', 'data-theme')) === 'dark', 'the theme changes');
  await reload(page);
  check((await page.getAttribute('html', 'data-theme')) === 'dark', 'the theme is remembered');
  await page.click('.nav button');
  await audit(page, 'wide menu, dark');
  await page.keyboard.press('Escape');
  check(!(await page.isVisible('#plans-menu')), 'Escape closes the wide menu');
  await page.context().close();

  /* ---- Damaged storage and links ---- */
  page = await open('/plan/', desktop);
  await page.evaluate(() => localStorage.setItem('ezpace.plan.v2', '{"settings":{"race":7}}'));
  await reload(page);
  check(await page.isVisible('.calendar'), 'damaged storage does not break the builder');
  await page.context().close();

  /* ---- Tools ---- */
  page = await open('/race-splits/', desktop);
  await radio(page, 'main', 'Hold back more');
  await radio(page, 'main', 'mi');
  const rows = await page.locator('.splits tbody tr').count();
  check(rows >= 13, `splits in miles: ${rows} rows`);
  check((await page.textContent('.splits__finish')).includes('1:50:19'), 'the finish time stays');
  await page.context().close();
  page = await open('/race-time-predictor/', desktop);
  await page.fill('.tool__form input', '45:00');
  await page.keyboard.press('Enter');
  check((await page.textContent('.predictions')).includes('1:39:17'), 'the predictor recalculates');
  await page.click('text=Build a plan from this result');
  await page.waitForURL(/\/plan\//);
  check(query(page).get('from') === '10k-45:00', 'the result goes to the builder');
  await page.context().close();

  /* ---- Phone ---- */
  page = await open(LINK, phone);
  const [a, b] = await pair(page);
  const held = await typeAt(page, a);
  await middle(page, a);
  const touch = await page.context().newCDPSession(page);
  const finger = (type, point) =>
    touch.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: point ? [{ x: point[0], y: point[1] }] : [],
    });
  const start = await centre(page, a);
  const end = await centre(page, b);
  await finger('touchStart', start);
  await page.waitForTimeout(350);
  await finger('touchMove', [(start[0] + end[0]) / 2, start[1]]);
  await finger('touchMove', end);
  await finger('touchEnd');
  await page.waitForTimeout(100);
  check((await typeAt(page, b)) === held, 'a session is dragged with a finger after a hold');
  await page.waitForTimeout(300);
  await page.tap(`.calendar [data-day="${b}"]`);
  await page.waitForSelector('dialog[open] .details');
  await audit(page, 'session sheet on a phone');
  await page.tap('dialog[open] [aria-label="A day earlier"]');
  check((await typeAt(page, b)) !== held || a === b + 1, 'the sheet moves the session');
  await page.tap('dialog[open] [aria-label="Close"]');
  await page.tap('.planner__edit');
  await page.waitForSelector('dialog[open] .plan-form');
  await audit(page, 'questions on a phone');
  await page.tap('dialog[open] >> text=Show the plan');
  await page.tap('.header__menu');
  await page.waitForSelector('dialog[open] .menu');
  await audit(page, 'menu on a phone');
  await page.tap('dialog[open] >> text=Race splits');
  await page.waitForURL(/race-splits/);
  await page.context().close();

  console.log(`features: ${count} checks`);
}
