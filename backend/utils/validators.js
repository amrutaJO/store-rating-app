const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePassword = (password) => {
  return /^(?=.*[A-Z])(?=.*[\W_]).{8,16}$/.test(password);
};

module.exports = {
  validateEmail,
  validatePassword,
};