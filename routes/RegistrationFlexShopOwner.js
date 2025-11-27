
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
let Shop_Logo = req.body.file_Logo;
let Shop_Name=req.body.txt_ShopName ;
let License_Image=req.body.file_LicenseImage ;
let License_Number=req.body.txt_LicenseNumber ;
let Location_ID=req.body.slt_LocationID ;
let username=req.body.txt_Username ;
let password=req.body.txt_Password ;
let Email=req.body.txt_Email;
let Phone_Number=req.body.txt_Phno
let Description=req.body.txt_Description;
let role="FlexShop";
var regdate=new Date();
let FlexShop_Status="REQUESTED";
let strquery=`INSERT INTO tbl_login(Username,Password,Role,Status_Login)VALUES(?,?,?,?)`;
console.log(strquery)
con.query(strquery, [username,password,role,FlexShop_Status],(err,result)=>{
    if (err)throw err
    let Login_ID=result.insertId;
    console.log(Login_ID);
    let strquery1=`INSERT INTO tbl_flexshopowner(Login_ID,FlexShop_Logo,FlexShop_Name,FlexShop_Location,Description,License_Image,License_Number,Phone_Number,FlexShop_Email,Reg_Date)VALUES(?,?,?,?,?,?,?,?,?,?)`;
    console.log(strquery1)
con.query(strquery1, [Login_ID,Shop_Logo,Shop_Name,Location_ID,Description,License_Image,License_Number,Phone_Number,Email,regdate],(err,result)=>{
    if (err)throw err
})
res.send({ message: 'Success' })
}) 
});
module.exports = router;