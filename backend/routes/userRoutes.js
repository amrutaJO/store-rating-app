const router = require("express").Router();

const bcrypt = require("bcrypt");

const db = require("../config/db");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");


// ====================================
// GET ALL STORES
// ====================================
router.get(
  "/stores",
  authMiddleware,

  (req, res) => {

    const userId =
      req.user.id;

    const search =
      req.query.search || "";

    const sql = `

    SELECT

    s.id,
    s.name,
    s.address,

    ROUND(AVG(r.rating),1)
    AS overallRating,

    (
      SELECT rating
      FROM ratingss
      WHERE userId=?
      AND storeId=s.id
    ) AS userRating

    FROM storess s

    LEFT JOIN ratingss r
    ON s.id = r.storeId

    WHERE

    s.name LIKE ?
    OR

    s.address LIKE ?

    GROUP BY s.id

    `;

    db.query(
      sql,

      [
        userId,

        `%${search}%`,
        `%${search}%`,
      ],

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

// ====================================
// ADD / UPDATE RATING
// ====================================
router.post(
  "/rate-store",
  authMiddleware,
  roleMiddleware("USER", "ADMIN"),
  (req, res) => {

    try {

      const {
        storeId,
        rating,
      } = req.body;

      if (
        rating < 1 ||
        rating > 5
      ) {
        return res.status(400).json({
          message:
            "Rating must be 1-5",
        });
      }

      db.query(
        `
        SELECT *
        FROM ratingss

        WHERE
        userId=?
        AND storeId=?
        `,
        [
          req.user.id,
          storeId,
        ],
        (err, existing) => {

          if (existing.length > 0) {

            // UPDATE
            db.query(
              `
              UPDATE ratingss
              SET rating=?

              WHERE
              userId=?
              AND storeId=?
              `,
              [
                rating,
                req.user.id,
                storeId,
              ],
              (err2) => {

                if (err2) {
                  return res
                    .status(500)
                    .json(err2);
                }

                res.json({
                  message:
                    "Rating updated",
                });
              }
            );

          } else {

            // INSERT
            db.query(
              `
              INSERT INTO ratingss
              (userId,storeId,rating)

              VALUES (?,?,?)
              `,
              [
                req.user.id,
                storeId,
                rating,
              ],
              (err3) => {

                if (err3) {
                  return res
                    .status(500)
                    .json(err3);
                }

                res.json({
                  message:
                    "Rating submitted",
                });
              }
            );
          }
        }
      );

    } catch (error) {

      res.status(500).json(error);
    }
  }
);


// ====================================
// UPDATE PASSWORD
// ====================================
router.put(
  "/update-password",
  authMiddleware,
  (req, res) => {

    try {

      const {
        oldPassword,
        newPassword,
      } = req.body;

      db.query(
        `
        SELECT *
        FROM userss
        WHERE id=?
        `,
        [req.user.id],
        async (err, data) => {

          if (data.length === 0) {
            return res.status(404).json({
              message:
                "User not found",
            });
          }

          const user = data[0];

          const match =
            await bcrypt.compare(
              oldPassword,
              user.password
            );

          if (!match) {
            return res.status(400).json({
              message:
                "Old password wrong",
            });
          }

          const hashed =
            await bcrypt.hash(
              newPassword,
              10
            );

          db.query(
            `
            UPDATE userss
            SET password=?
            WHERE id=?
            `,
            [
              hashed,
              req.user.id,
            ],
            (err2) => {

              if (err2) {
                return res
                  .status(500)
                  .json(err2);
              }

              res.json({
                message:
                  "Password updated",
              });
            }
          );
        }
      );

    } catch (error) {

      res.status(500).json(error);
    }
  }
);

module.exports = router;