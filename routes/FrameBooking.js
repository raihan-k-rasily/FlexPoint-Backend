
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
let FlexFrame_ID=req.body.FlexFrame_ID;
let Login_ID=req.body.Login_ID;
let Start_Date=req.body.date_StartDate;
let Booking_Remark=req.body.txt_FrameRemark;
let End_Date=req.body.date_EndDate;
var Booking_Date=new Date();
let Booking_Status="REQUESTED";
// let Payment_Type="FrameBooking";
// let Payment_Date=new Date();
// let Payment_Status="REQUESTED";
let Booking_Amount=req.body.txt_Amount;
// console.log(rentamount)
let strquery=`INSERT INTO tbl_framebooking(FlexFrame_ID,Login_ID,Booking_Date,Start_Date,End_Date,Booking_Remark,Booking_Amount,Booking_Status)VALUES(?,?,?,?,?,?,?,?)`;
console.log(strquery)
con.query(strquery, [FlexFrame_ID,Login_ID,Booking_Date,Start_Date,End_Date,Booking_Remark,Booking_Amount,Booking_Status],(err,result)=>{
    if (err)throw err
    // let Type_ID=result.insertId;
    // console.log(Login_ID);
//     let strquery1=`INSERT INTO tbl_flexframeowner(FlexFrameOwner_Name,Location_ID,FlexFrameOwner_Email,OwnerContact_No,OwnerReg_Date,Login_ID)VALUES(?,?,?,?,?,?)`;
//     console.log(strquery1)
// con.query(strquery1, [ownername,ownerlocation,Email,contactno,regdate,Login_ID],(err,result)=>{
//     if (err)throw err


    // let strquery1=`INSERT INTO tbl_payment(Payment_Type,Type_ID,Payment_Amount,Payment_Date,Payment_Status)VALUES(?,?,?,?,?)`;
    // con.query(strquery1, [Payment_Type,Type_ID,Payment_Amount,Payment_Date,Payment_Status])
    // console.log(strquery1)        

    res.send({ message: 'Success' })
})
// }) 
});
module.exports = router;