const router = require("express").Router();

const bcrypt = require("bcrypt");

const db = require("../config/db");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

// =============================
// ADD USER
// =============================
router.post(
  "/add-user",
  authMiddleware,
  roleMiddleware("ADMIN"),
  async (req, res) => {
    try {
      const {
        name,
        email,
        password,
        address,
        role,
      } = req.body;

      const hashedPassword = await bcrypt.hash(
        password,
        10
      );

      db.query(
        `
        INSERT INTO userss
        (name,email,password,address,role)
        VALUES (?,?,?,?,?)
        `,
        [
          name,
          email,
          hashedPassword,
          address,
          role,
        ],
        (err) => {
          if (err) {
            return res.status(500).json(err);
          }

          res.json({
            message: "User added successfully",
          });
        }
      );
    } catch (error) {
      res.status(500).json(error);
    }
  }
);


// =============================
// ADD STORE
// =============================
router.post(
  "/add-store",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    try {
      const {
        name,
        email,
        address,
        ownerId,
      } = req.body;

      db.query(
        `
        INSERT INTO storess
        (name,email,address,ownerId)
        VALUES (?,?,?,?)
        `,
        [
          name,
          email,
          address,
          ownerId,
        ],
        (err) => {
          if (err) {
            return res.status(500).json(err);
          }

          res.json({
            message: "Store added successfully",
          });
        }
      );
    } catch (error) {
      res.status(500).json(error);
    }
  }
);


// =============================
// DASHBOARD STATS
// =============================
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    try {
      db.query(
        "SELECT COUNT(*) AS totalUsers FROM userss",
        (err1, users) => {
          db.query(
            "SELECT COUNT(*) AS totalStores FROM storess",
            (err2, stores) => {
              db.query(
                "SELECT COUNT(*) AS totalRatings FROM ratingss",
                (err3, ratings) => {

                  res.json({
                    totalUsers:
                      users[0].totalUsers,

                    totalStores:
                      stores[0].totalStores,

                    totalRatings:
                      ratings[0].totalRatings,
                  });
                }
              );
            }
          );
        }
      );
    } catch (error) {
      res.status(500).json(error);
    }
  }
);


// =============================
// GET ALL USERS
// =============================
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    try {

      const {
        search = "",
        role = "",
        sort = "DESC",
      } = req.query;

      const sql = `
        SELECT
        id,
        name,
        email,
        address,
        role,
        createdAt

        FROM userss

        WHERE
        name LIKE ?
        AND role LIKE ?

        ORDER BY createdAt ${sort}
      `;

      db.query(
        sql,
        [
          `%${search}%`,
          `%${role}%`,
        ],
        (err, data) => {

          if (err) {
            return res.status(500).json(err);
          }

          res.json(data);
        }
      );
    } catch (error) {
      res.status(500).json(error);
    }
  }
);


// =============================
// GET ALL STORES
// =============================
router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    try {

      const {
        search = "",
        sort = "DESC",
      } = req.query;

      const sql = `
      SELECT
      s.*,

      (
        SELECT AVG(rating)
        FROM ratingss
        WHERE storeId=s.id
      ) AS rating

      FROM storess s

      WHERE s.name LIKE ?

      ORDER BY s.createdAt ${sort}
      `;

      db.query(
        sql,
        [`%${search}%`],
        (err, data) => {

          if (err) {
            return res.status(500).json(err);
          }

          res.json(data);
        }
      );
    } catch (error) {
      res.status(500).json(error);
    }
  }
);


router.get(
  "/stats",
  authMiddleware,
  (req, res) => {

    const stats = {};

    db.query(
      "SELECT COUNT(*) AS totalUsers FROM userss",

      (err, users) => {

        stats.users =
          users[0].totalUsers;

        db.query(
          "SELECT COUNT(*) AS totalStores FROM storess",

          (err2, stores) => {

            stats.stores =
              stores[0].totalStores;

            db.query(
              "SELECT COUNT(*) AS totalRatings FROM ratingss",

              (err3, ratings) => {

                stats.ratings =
                  ratings[0]
                  .totalRatings;

                res.json(stats);
              }
            );
          }
        );
      }
    );
  }
);

module.exports = router;