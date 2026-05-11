const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const Dotenv = require('dotenv-webpack');

module.exports = (env) => {
  const envFile = env.ENV ? `.env.${env.ENV}` : '.env.local';
  const envName = env.ENV || 'local';

  return {
    mode: env.ENV === 'prod' ? 'production' : 'development',
    entry: './src/index.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'bundle.js',
      clean: true,
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './src/index.html',
        title: 'App',
        envName: envName,
      }),
      new Dotenv({
        path: path.resolve(__dirname, envFile),
        safe: false,
      }),
    ],
  };
};