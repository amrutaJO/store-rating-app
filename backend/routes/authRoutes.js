const router = require("express").Router();

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const db = require("../config/db");

const {
  validateEmail,
  validatePassword,
} = require("../utils/validators");


// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    if (name.length < 20 || name.length > 60) {
      return res.status(400).json({
        message: "Name must be 20-60 chars",
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        message: "Invalid email",
      });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({
        message:
          "Password must contain uppercase and special character",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      `INSERT INTO userss 
      (name,email,password,address,role)
      VALUES (?,?,?,?,?)`,
      [name, email, hashedPassword, address, "USER"],
      (err) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: "Signup successful",
        });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
});


// LOGIN
router.post("/login", (req, res) => {

  const { email, password } = req.body;

  console.log("LOGIN BODY:", req.body);

  db.query(
    "SELECT * FROM userss WHERE email=?",
    [email],
    async (err, data) => {

      console.log("DB DATA:", data);

      if (err) {
        console.log(err);

        return res.status(500).json({
          message: "Database error",
        });
      }

      if (data.length === 0) {
        return res.status(400).json({
          message: "User not found",
        });
      }

      const user = data[0];

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      console.log("PASSWORD MATCH:", isMatch);

      if (!isMatch) {
        return res.status(400).json({
          message: "Wrong password",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "7d",
        }
      );

      res.json({
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
});    }
  );
});

module.exports = router;