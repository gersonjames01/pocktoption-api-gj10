const axios = require('axios');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const response = await axios.post('https://api.pocktoption.com/api/login', {
      email,
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ 
      error: 'Erro na autenticação',
      details: error.response?.data || error.message 
    });
  }
};

module.exports = { login };