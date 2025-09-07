const getLoginPage = (req, res) => {
    res.send('Login Page');
}

const getRegisterPage = (req, res) => {
    res.send('Register Page');
}

module.exports = { getLoginPage, getRegisterPage }