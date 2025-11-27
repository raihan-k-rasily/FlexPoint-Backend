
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
let ownername = req.body.ownername;
let ownerlocation=req.body.slt_LocationID1 ;
let Email=req.body.Email ;
let username=req.body.txt_Username ;
let password=req.body.txt_Password ;
let fleximage=req.body.File_FlexImage;
let lisenceimg=req.body.File_LisenceImage;
let contactno=req.body.Contact_No
let slt_LocationID2=req.body.slt_LocationID2;
let Route=req.body.txt_Route;
let Size=req.body.txt_Size;
let rentamount=req.body.rentamount;
let description=req.body.description;
let role="FrameOwner";
let status="REQUESTED";
var regdate=new Date();
let flexframestatus="REQUESTED";
let strquery=`INSERT INTO tbl_login(Username,Password,Role,Status_Login)VALUES(?,?,?,?)`;
console.log(strquery)
con.query(strquery, [username,password,role,status],(err,result)=>{
    if (err)throw err
    let Login_ID=result.insertId;
    console.log(Login_ID);
    let strquery1=`INSERT INTO tbl_flexframeowner(FlexFrameOwner_Name,Location_ID,FlexFrameOwner_Email,OwnerContact_No,OwnerReg_Date,Login_ID)VALUES(?,?,?,?,?,?)`;
    console.log(strquery1)
con.query(strquery1, [ownername,ownerlocation,Email,contactno,regdate,Login_ID],(err,result)=>{
    if (err)throw err


    let strquery2=`INSERT INTO tbl_flexframe(Login_ID
    ,Location_ID,FlexFrame_Image,FlexFrameLicense_Image,FlexFrame_Route,FlexFrame_Size,Description,FlexFrameRegistration_Date,FlexFrame_Status,RentPerMonth)VALUES(?,?,?,?,?,?,?,?,?,?)`;
    console.log(strquery2)

    con.query(strquery2, [Login_ID,slt_LocationID2,fleximage,lisenceimg,Route,Size,description,regdate,flexframestatus,rentamount])
        

})
res.send({ message: 'Success' })
}) 
});
module.exports = router;