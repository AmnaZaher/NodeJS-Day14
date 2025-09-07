const Allusers = (req, res) => {
    res.send('users')
}

const newUser = (req, res) => {
    const { name } = req.body;
    res.send(`new user added ${name}`);
}

module.exports = { Allusers, newUser }