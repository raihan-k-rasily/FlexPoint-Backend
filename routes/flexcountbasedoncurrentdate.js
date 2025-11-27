var express = require('express');
var router = express.Router();
var mysql = require('mysql');
var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_flexpoint"
});

router.get('/', (req, res, next) => {
  var CURRENT_DATE = new Date();

  // The query to fetch booking count for the current month
  let query = `SELECT COUNT(m.FlexShop_ID) AS Makingcount, f.FlexShop_Name
FROM tbl_flexmaking m
INNER JOIN tbl_flexshopowner f ON m.FlexShop_ID = f.FlexShop_ID
WHERE YEAR(m.Making_Date) = YEAR(CURDATE())
GROUP BY f.FlexShop_ID, f.FlexShop_Name`;

  console.log(query);

  con.query(query, (err, rows) => {
    if (err) throw err;
    res.send(rows);
  });
});

module.exports = router;
