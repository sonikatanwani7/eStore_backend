const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const register = async (req, res) => {
  const { userName, email, password } = req.body;

  if (!userName || !email || !password) {
    return res
      .status(400)
      .send("bad request. Please provide all the required fields");
  }

  try {
    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) {
      return res
        .status(409)
        .send("user already exists. please provide a different emailid");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
      userName,
      email,
      passwordHash,
    };

    await User.create(newUser);
    res.status(201).json({
      name: userName,
      email: normalizedEmail,
      message: "User registered successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("500 server error");
  }
};

const login = async (req, res) => {
  // flow:
  // user provides credentials.. FE has to send this to BE to validate. it is sent as-is from FE like in case of register. HTTPS does the encryption n all.
  //on the BE, validation is done against the DB.. server issues token to be sent every next request now the user is aable to access resources freely thru token.
  // token is just a signature.. signature verification is done easily. it is fast, conforming to the stateless nature of http

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send("missing required fields");
  }

  try {
    const emailNormalised = email.toLowerCase().trim();
    const found = await User.findOne({ email: emailNormalised });
    if(!found){
        return res.status(401).send('User not found')
    }
    if (!await bcrypt.compare(password, found.passwordHash)) {
      return res.status(401).send("bad credentials");
    }
    const token = jwt.sign({id:found._id}, process.env.JWT_SECRET, { //payload combined with secret is signature
      expiresIn: "1h",
    });
    //the backend sends the token to the frontend in the login response your res.json({ token })
    res.json({ token: token, userName:found.userName });
  } catch (err) {
    console.log(err);
    res.status(500).send("DB server error");
  }
};

module.exports = { register, login };
