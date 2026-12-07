module.exports = {
  '/api': {
    target: process.env.API_URL || 'http://localhost:5080',
    secure: false,
    changeOrigin: true,
  },
};
