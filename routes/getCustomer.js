var express = require('express');
var router = express.Router();
var mysql = require('mysql');
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_flexpoint"
});
router.post('/', (req, res, next) =>{
    let Login_ID = req.body.Login_ID;
    let query = `SELECT * FROM tbl_customer tc INNER JOIN tbl_login tlog ON tc.Login_ID = tlog.Login_ID 
 INNER JOIN tbl_location tl ON tc.Customer_Location = tl.Location_ID where tc.Login_ID='${Login_ID}'`;
    console.log(query);
    con.query(query, (err, rows) => {
        if (err) throw err;
        res.send(rows);
    });
});
module.exports = router;