const axios = require('axios');

axios.get('https://vk.com')
  .then(response => {
    console.log('status:', response.status);
    console.log('answer:');
    console.log(response.data.substring(0, 500));
  })
  .catch(error => {
    console.error('error:', error.message);
  });