const apiUrl = process.env.API_URL;
const debugMode = process.env.DEBUG_MODE;
const appTitle = process.env.APP_TITLE;

document.getElementById('info').innerHTML = `
  <p>API URL: <strong>${apiUrl}</strong></p>
  <p>Debug Mode: <strong>${debugMode}</strong></p>
`;
console.log('App Title:', appTitle);