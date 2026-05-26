const router = require("express").Router();
const db = require("../db");

// ADD USER
router.post("/add-user", (req, res) => {
  const { name, email, password, address, role } = req.body;

  db.query(
    "INSERT INTO userss (name,email,password,address,role) VALUES (?,?,?,?,?)",
    [name, email, password, address, role],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "User added" });
    }
  );
});

// ADD STORE
router.post("/add-store", (req, res) => {
  const { name, email, address, ownerId } = req.body;

  db.query(
    "INSERT INTO storess (name,email,address,ownerId) VALUES (?,?,?,?)",
    [name, email, address, ownerId],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Store added" });
    }
  );
});

// DASHBOARD
router.get("/dashboard", (req, res) => {
  db.query("SELECT COUNT(*) AS users FROM userss", (e1, u) => {
    db.query("SELECT COUNT(*) AS stores FROM storess", (e2, s) => {
      db.query("SELECT COUNT(*) AS ratings FROM ratingss", (e3, r) => {
        res.json({
          users: u[0].users,
          stores: s[0].stores,
          ratings: r[0].ratings,
        });
      });
    });
  });
});

module.exports = router;