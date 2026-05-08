// api/ProductsApi.js
export class ProductsApi {

  constructor(request) {
    this.request = request;
  }

  async getProductsList() {
    //Send a GET request to retrieve all products from the catalog
    return this.request.get('/api/productsList');
  }

  async searchProduct(productName) {
    //Send a POST request to search for a product by name   
    return this.request.post('/api/searchProduct', {
      form: {
        search_product: productName
      }
    });
  }
}