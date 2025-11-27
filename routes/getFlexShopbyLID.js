var express = require('express');
var router = express.Router();
var mysql = require('mysql');
var con = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "db_flexpoint"
});
router.post('/', (req, res, next) => {
    let Location_ID = req.body.slt_LocationID;
//  let query = `SELECT * FROM tbl_flexframe tff INNER JOIN tbl_location tl ON tff.Location_ID = tl.Location_
// ID INNER JOIN tbl_flexframeowner tffo ON tff.FlexFrameOwner_ID = tffo.FlexFrameOwner_ID`;
let query=`SELECT * FROM tbl_flexshopowner tfso INNER JOIN tbl_login tlog ON tlog.Login_ID=tfso.Login_ID INNER JOIN tbl_location tl ON tfso.FlexShop_Location = tl.Location_ID INNER JOIN tbl_district td ON td.District_ID = tl.District_ID WHERE tl.Location_ID=${Location_ID} AND  Status_Login='ACTIVE';`
 console.log(query);
 con.query(query, (err, rows) =>
 {
 if (err) throw err;
 res.send(rows);
 });
 });
 module.exports = router;