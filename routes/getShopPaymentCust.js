var express = require('express');
var router = express.Router();
var mysql = require('mysql');
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_flexpoint"
});
router.post('/', (req, res, next) => {
    let Login_ID = req.body.Login_ID;
    //  let query = `SELECT * FROM tbl_flexframe tff INNER JOIN tbl_location tl ON tff.Location_ID = tl.Location_
    // ID INNER JOIN tbl_flexframeowner tffo ON tff.FlexFrameOwner_ID = tffo.FlexFrameOwner_ID`;
    let query = `SELECT * FROM tbl_flexshopowner tfso INNER JOIN tbl_flexmaking tfm ON tfso.FlexShop_ID=tfm.FlexShop_ID 
INNER JOIN tbl_customer tc ON tc.Login_ID=tfm.Customer_ID INNER JOIN tbl_location tl ON tfso.FlexShop_Location = tl.Location_ID 
INNER JOIN tbl_flexmaterial tm ON tm.FlexMaterial_ID=tfm.FlexMaterial_ID INNER JOIN tbl_district td ON td.District_ID = tl.District_ID 
INNER JOIN tbl_login tlog ON tlog.Login_ID=tc.Login_ID INNER JOIN tbl_payment tp ON  tp.Type_ID=tfm.FlexMaking_ID  
WHERE tc.Login_ID=${Login_ID} AND tp.Payment_Type='FlexMaking';`
    console.log(query);
    con.query(query, (err, rows) => {
        if (err) throw err;
        res.send(rows);
    });
});
module.exports = router;