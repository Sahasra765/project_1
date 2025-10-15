// app_server/controllers/main.js
const index = (req, res) => {
  console.log('Homepage controller called');
  res.render('index', {
    title: 'Express',
    message: 'Welcome to Express MVC structure!'
  });
};

module.exports = { index };
