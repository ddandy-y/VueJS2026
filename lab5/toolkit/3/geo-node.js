const axios = require('axios');

axios.get('https://json.geoiplookup.io/')
  .then(response => {
    console.log('status:', response.status);
    console.log('data:');
    console.log(JSON.stringify(response.data, null, 2));
  })
  .catch(error => {
    console.error('error:', error.message);
  });