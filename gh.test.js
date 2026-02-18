let page;

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(() => {
  page.close();
});

describe('Github page tests', () => {
  beforeEach(async () => {
    await page.goto('https://github.com/team');
  });
  test('The h1 header content', async () => {
    const expected = 'GitHub · Change is constant. GitHub keeps you ahead. · GitHub';
    const firstLink = await page.$('header div div a');
    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toEqual(expected);
  }, 7000);

  test('The first link attribute', async () => {
    const expected = '#start-of-content';
    const actual = await page.$eval('a', link => link.getAttribute('href'));
    expect(actual).toEqual(expected);
  }, 6000);

  test('The page contains Sign in button', async () => {
    const btnSelector = '.btn-large-mktg.btn-mktg';
    const expected = 'Get started with Team';
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, link => link.textContent);
    expect(actual).toContain(expected);
  }, 8000);
});

test('Github page https://github.com/features/models test', async () => {
  await page.goto('https://github.com/features/models');
  const expected = 'GitHub Models · Build AI-powered projects with industry-leading · GitHub';
  const actual = await page.title();

  expect(actual).toEqual(expected);
}, 6000);

test('Github page https://github.com/enterprise/startups test', async () => {
  await page.goto('https://github.com/enterprise/startups');
  const expected = 'GitHub for Startups: Build your startup on GitHub · GitHub';
  const actual = await page.title();

  expect(actual).toEqual(expected);
}, 6000);

test('Github page https://github.com/resources/events test', async () => {
  await page.goto('https://github.com/resources/events');
  const expected = 'Upcoming GitHub events, webinars & developer conferences · GitHub';
  const actual = await page.title();

  expect(actual).toEqual(expected);
}, 6000);
