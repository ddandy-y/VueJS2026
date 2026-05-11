import axios from 'axios';

const output = document.getElementById('output');
output.textContent = 'get request send';

axios.get('https://vk.com')
  .then(response => {
    output.textContent = 'ok, status: ' + response.status;
  })
  .catch(error => {
    output.textContent = 'error, status: ' + error.message;
    console.error('details:', error);
  });