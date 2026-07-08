const BASE_URL = 'https://api.demoblaze.com';

export class ApiClient {
  constructor(request) {
    this.request = request;
  }

  async signup(username, password) {
    return this.request.post(`${BASE_URL}/signup`, {
      data: { username, password },
    });
  }

  async login(username, password) {
    return this.request.post(`${BASE_URL}/login`, {
      data: { username, password },
    });
  }

  async extractAuthToken(loginResponse) {
    const token = await loginResponse.text();
    return token
      .trim()
      .replace(/^['"]+|['"]+$/g, '')
      .replace(/^Auth_token:\s*/i, '')
      .trim();
  }

  async addToCart(cookie, prodId) {
    return this.request.post(`${BASE_URL}/addtocart`, {
      data: {
        id: Date.now(),
        cookie,
        prod_id: prodId,
        flag: true,
      },
    });
  }

  async viewCart(cookie) {
    return this.request.post(`${BASE_URL}/viewcart`, {
      data: {
        cookie,
        flag: true,
      },
    });
  }

  async deleteItem(id, cookie) {
    return this.request.post(`${BASE_URL}/deleteitem`, {
      data: {
        id,
        cookie,
      },
    });
  }
}