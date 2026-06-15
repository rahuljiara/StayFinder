exports.pageNotFound = (req, res, next) => {
  res.render('pages/error', {
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user
  });
}