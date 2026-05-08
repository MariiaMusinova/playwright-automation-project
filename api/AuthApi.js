// api/AuthApi.js
export class AuthApi {
  constructor(request) {
    this.request = request;
  }

  async login(user) {
    // This site strictly expects standard x-www-form-urlencoded parameters
    return await this.request.post('/api/verifyLogin', {
      form: {
        email: user.email,
        password: user.password
      }
    });
  }
}