
var express = require('express'); 
var router = express.Router(); 
var mysql = require('mysql');
var con = mysql.createConnection({ 
host: "localhost",
user: "root",
password: "",
database: "db_flexpoint"
});
/* GET users listing. */ 
router.post('/',(req,res,next)=>{
let District_ID = req.body.slt_DistrictID;
let Location_Name = req.body.txt_LocationName; 
console.log(Location_Name);
let query = `SELECT * FROM tbl_location where Location_Name='${Location_Name}' AND District_ID='${District_ID}';`;
con.query(query, (err, rows) => { 
if (err) throw err;
if (rows== "") {
let strquery =`INSERT INTO tbl_location (District_ID,Location_Name) VALUES(?,?);`;
console.log(strquery);
con.query(strquery, [District_ID,Location_Name]) 
res.send({ message: 'Success' })
}
else {
res.send({ message: 'Failed' })
}
// console.log("1 record inserted");
});
});
module.exports = router;