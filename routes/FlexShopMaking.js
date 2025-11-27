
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
let Flex_Image = req.body.file_FlexImage;
let Logo=req.body.file_Logo ;
let Customer_ID=req.body.Login_ID ;
let FlexMaterial_ID=req.body.slt_FlexMaterialID ;
let Content=req.body.txt_Content ;
let Amount=0 ;
let Required_Date=req.body.date_RequiredDate;
let Making_Remark=req.body.txt_Remark;
let FlexShop_ID=req.body.FlexShop_ID ;
let status="REQUESTED";
var Making_Date=new Date();
    let strquery1=`INSERT INTO tbl_flexmaking(FlexShop_ID,Customer_ID,Making_Date,FlexMaterial_ID,Flex_Image,Content,Logo,Amount,Required_Date,Making_Remark,Status)VALUES(?,?,?,?,?,?,?,?,?,?,?)`;
    console.log(strquery1)
con.query(strquery1, [FlexShop_ID,Customer_ID,Making_Date,FlexMaterial_ID,Flex_Image,Content,Logo,Amount,Required_Date,Making_Remark,status],(err,result)=>{
    if (err)throw err
})
res.send({ message: 'Success' })
});
module.exports = router;