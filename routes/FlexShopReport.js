var express = require('express');
var router = express.Router();
var mysql=require('mysql');
var con=mysql.createConnection({
host:"localhost",
user:"root",
password:"",
database:"db_flexpoint"
});
/* GET users listing. */
router.post('/', function(req, res, next) {
let Login_ID=req.body.Login_ID;
let startdate=req.body.startdate;
let enddate=req.body.enddate;
let qry=`SELECT * FROM tbl_payment p INNER JOIN tbl_flexmaking m ON p.Type_ID=m.FlexMaking_ID INNER JOIN 
tbl_flexshopowner fs ON fs.FlexShop_ID=m.FlexShop_ID 
inner join tbl_customer c on c.Login_ID=m.Customer_ID WHERE  fs.Login_ID='${Login_ID}' AND
Payment_Date>'${startdate}' and Payment_Date<'${enddate}' AND Payment_Type='FlexMaking'` ;
console.log(qry)
con.query(qry,(err,row)=>{
if (err) throw err;
res.send(row);
});
});
module.exports = router;