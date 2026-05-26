const router = require("express").Router();
const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET = "secret";

// SIGNUP
router.post("/signup", async (req, res) => {
  const { name, email, password, address } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO userss (name,email,password,address,role) VALUES (?,?,?,?, 'USER')",
    [name, email, hash, address],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "User created" });
    }
  );
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM userss WHERE email=?",
    [email],
    async (err, data) => {
      if (err || data.length === 0)
        return res.json({ error: "Invalid credentials" });

      const user = data[0];

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.json({ error: "Invalid credentials" });

      const token = jwt.sign(user, SECRET);

      res.json({ token, user });
    }
  );
});

module.exports = router;