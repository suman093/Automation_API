const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const username = 'playwright_' + Date.now();
  const password = 'Test1234!';

  const signup = await page.request.post('https://api.demoblaze.com/signup', { data: { username, password } });
  console.log('signup status', signup.status());
  console.log('signup body', await signup.text());

  const login = await page.request.post('https://api.demoblaze.com/login', { data: { username, password } });
  const loginBody = await login.text();
  console.log('login status', login.status());
  console.log('login raw', JSON.stringify(loginBody));

  const token = loginBody.replace(/^"|"$/g, '').replace(/^Auth_token:\s*/i, '').trim();
  console.log('extracted token', JSON.stringify(token));

  const view = await page.request.post('https://api.demoblaze.com/viewcart', {
    data: { cookie: token, flag: true },
  });
  console.log('view status', view.status());
  console.log('view body', await view.text());

  await browser.close();
})();
