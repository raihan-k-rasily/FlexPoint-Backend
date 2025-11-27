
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
let txt_CustomerName=req.body.txt_CustomerName ;
let Location_ID=req.body.slt_LocationID ;
let username=req.body.txt_Username ;
let password=req.body.txt_Password ;
let Email=req.body.txt_Email;
let Phone_Number=req.body.txt_PhoneNo;
let Pin_Code=req.body.txt_PinCode;
let role="Customer";
var regdate=new Date();
let Customer_Status="ACTIVE";
let strquery=`INSERT INTO tbl_login(Username,Password,Role,Status_Login)VALUES(?,?,?,?)`;
console.log(strquery)
con.query(strquery, [username,password,role,Customer_Status],(err,result)=>{
    if (err)throw err
    let Login_ID=result.insertId;
    console.log(Login_ID);
    let strquery1=`INSERT INTO tbl_customer(Login_ID,Customer_Name,Customer_Location,Customer_PinCode,Customer_PhNo,Customer_Email,Customer_RegDate)VALUES(?,?,?,?,?,?,?)`;
    console.log(strquery1)
con.query(strquery1, [Login_ID,txt_CustomerName,Location_ID,Pin_Code,Phone_Number,Email,regdate],(err,result)=>{
    if (err)throw err
})
res.send({ message: 'Success' })
}) 
});
module.exports = router;