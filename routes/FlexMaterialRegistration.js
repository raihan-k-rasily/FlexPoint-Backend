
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
let FlexMaterial_Name = req.body.txt_FlexMaterialName; 
console.log(FlexMaterial_Name);
let query = `SELECT * FROM tbl_flexmaterial where FlexMaterial_Name='${FlexMaterial_Name}';`;
con.query(query, (err, rows) => { 
if (err) throw err;
if (rows== "") {
let strquery =`INSERT INTO tbl_flexmaterial (FlexMaterial_Name) VALUES(?);`;
console.log(strquery);
con.query(strquery, [FlexMaterial_Name]) 
res.send({ message: 'Success' })
}
else {
res.send({ message: 'Failed' })
}
// console.log("1 record inserted");
});
});
module.exports = router;