const router = require("express").Router();

const db = require("../config/db");

const authMiddleware =
require("../middleware/authMiddleware");


// ===================================
// OWNER DASHBOARD
// ===================================
router.get(
  "/dashboard",
  authMiddleware,
  (req, res) => {

    const ownerId = req.user.id;
const sql = `
SELECT

s.name AS storeName,

(
  SELECT ROUND(AVG(r2.rating),1)
  FROM ratingss r2
  WHERE r2.storeId = s.id
) AS averageRating,

u.name AS userName,

u.email,

r.rating

FROM storess s

LEFT JOIN ratingss r
ON s.id = r.storeId

LEFT JOIN userss u
ON r.userId = u.id

WHERE s.ownerId=?
`;
    db.query(
      sql,
      [ownerId],
      (err, data) => {

        if (err) {
          return res
          .status(500)
          .json(err);
        }

        res.json(data);
      }
    );
  }
);

module.exports = router;