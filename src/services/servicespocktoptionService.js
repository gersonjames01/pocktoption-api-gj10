const axios = require('axios');

class PocktOptionService {
  constructor() {
    this.baseURL = 'https://api.pocktoption.com';
    this.session = null;
  }

  async makeAuthenticatedRequest(endpoint, data) {
    try {
      const response = await axios.post(`${this.baseURL}${endpoint}`, data, {
        headers: {
          'Authorization': `Bearer ${this.session?.token}`,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message);
    }
  }

  // Adicione outros métodos conforme necessidade da API
}

module.exports = new PocktOptionService();