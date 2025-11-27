var mysql = require('mysql');
var express = require('express');
var router = express.Router();
var con = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "db_flexpoint"
});

router.post('/',(req,res,next)=>{
    let Username= req.body.txt_Username;
    let Password= req.body.txt_Password;
    let strquery = `SELECT * FROM tbl_login WHERE Username='${Username}' AND  Password='${Password}' AND (Status_Login='ACTIVE' OR Status_Login='ACCEPTED')`;
   console.log(strquery)
    con.query(strquery,(err,result)=>{
         
        if(err) {console.log(err);}
        // console.log(result);
        res.send(result)
    });
});
module.exports = router;