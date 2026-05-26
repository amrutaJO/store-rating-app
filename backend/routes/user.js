const router = require("express").Router();
const db = require("../db");

// GET STORES + RATINGS
router.get("/stores/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT s.*,
    (SELECT AVG(rating) FROM ratingss WHERE storeId=s.id) as avgRating,
    (SELECT rating FROM ratingss WHERE storeId=s.id AND userId=?) as myRating
    FROM storess s
  `;

  db.query(sql, [userId], (err, data) => {
    res.json(data);
  });
});

// ADD / UPDATE RATING
router.post("/rate", (req, res) => {
  const { userId, storeId, rating } = req.body;

  db.query(
    "SELECT * FROM ratingss WHERE userId=? AND storeId=?",
    [userId, storeId],
    (err, data) => {
      if (data.length > 0) {
        db.query(
          "UPDATE ratingss SET rating=? WHERE userId=? AND storeId=?",
          [rating, userId, storeId],
          () => res.json({ message: "Rating updated" })
        );
      } else {
        db.query(
          "INSERT INTO ratingss (userId,storeId,rating) VALUES (?,?,?)",
          [userId, storeId, rating],
          () => res.json({ message: "Rating added" })
        );
      }
    }
  );
});

module.exports = router;