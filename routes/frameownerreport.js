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
let qry=`SELECT * FROM tbl_payment p INNER JOIN tbl_framebooking b ON p.Type_ID=b.FrameBooking_ID INNER JOIN 
tbl_flexframe ff ON ff.FlexFrame_ID=b.FlexFrame_ID 
inner join tbl_customer c on c.Login_ID=b.Login_ID WHERE  ff.Login_ID='${Login_ID}' AND
Payment_Date>'${startdate}' and Payment_Date<'${enddate}'` ;
console.log(qry)
con.query(qry,(err,row)=>{
if (err) throw err;
res.send(row);
});
});
module.exports = router;