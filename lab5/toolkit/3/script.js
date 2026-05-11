import axios from 'axios';

const output = document.getElementById('output');
output.textContent = 'request to geoiplookup.io';

axios.get('https://json.geoiplookup.io/')
  .then(response => {
    const data = response.data;
    const info = {
      ip: data.ip,
      country: data.country_name,
      city: data.city,
      isp: data.isp,
    };
    output.textContent = 'ok:\n' + JSON.stringify(info, null, 2);
  })
  .catch(error => {
    output.textContent = 'error: ' + error.message;
  });