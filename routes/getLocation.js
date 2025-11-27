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
let District_ID = req.body.slt_DistrictID;
console.log(District_ID);
let query = `SELECT * FROM tbl_location tl inner join 
tbl_district td on td.District_ID=tl.District_ID where 
tl.District_ID='${District_ID}'`;
console.log(query);
con.query(query,(err,rows) => {
if (err) throw err;
res.send(rows);
});
});
module.exports = router;