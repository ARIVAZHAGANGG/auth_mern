const router = require('express').Router();
const bcrypt = require('bcrypt');
const { User, registerSchema } = require('../model/user');

router.post('/', async (req, res) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const exists = await User.findOne({ email: value.email.toLowerCase() });
    if (exists) return res.status(409).send('user with this email already exists');

    const saltRounds = Number(process.env.SALT_ROUNDS) || 10;   
    const passwordHash = await bcrypt.hash(value.password, saltRounds);

    const user = await User.create({
      firstName: value.firstName,
      lastName: value.lastName,
      email: value.email.toLowerCase(),
      passwordHash
    });

    return res.status(201).send({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });
  } catch (err) {
    console.error("Register error:", err.message);
    return res.status(500).send("Internal Server Error");
  }
});

module.exports = router;
