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
 let query = `SELECT * FROM tbl_flexframeowner tffo INNER JOIN tbl_login tlog ON tffo.Login_ID = tlog.Login_ID INNER JOIN tbl_location tl ON tffo.Location_ID = tl.Location_ID where Status_Login='REQUESTED'`;
 console.log(query);
 con.query(query, (err, rows) =>
 {
 if (err) throw err;
 res.send(rows);
 });
 });
 module.exports = router;