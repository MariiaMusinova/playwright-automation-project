// api/UsersApi.js  
export class UsersApi {

  constructor(request) {
    this.request = request;
  }

  async createUser(userData) {
    return this.request.post('/api/createAccount', {
      form: userData
    });
  }

  async deleteUser(email, password) {
    // This site expects standard form data parameters to delete an account
    return this.request.delete('/api/deleteAccount', {
      form: {
        email,
        password
      }
    });
  }
}