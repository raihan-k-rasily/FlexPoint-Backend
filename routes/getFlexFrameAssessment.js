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
    let FlexFrame_ID = req.body.FlexFrame_ID;
    //  let query = `SELECT * FROM tbl_flexframe tff INNER JOIN tbl_location tl ON tff.Location_ID = tl.Location_
    // ID INNER JOIN tbl_flexframeowner tffo ON tff.FlexFrameOwner_ID = tffo.FlexFrameOwner_ID`;
    let query = `SELECT * FROM tbl_flexframeowner tffo INNER JOIN tbl_flexframe tff ON tff.Login_ID = tffo.Login_ID 
INNER JOIN tbl_framebooking tfb ON tfb.FlexFrame_ID=tff.FlexFrame_ID INNER JOIN tbl_customer tc ON tc.Login_ID=tfb.Login_ID
INNER JOIN tbl_location tl ON tc.Customer_Location = tl.Location_ID INNER JOIN tbl_district td ON td.District_ID = tl.District_ID 
WHERE tff.FlexFrame_ID=${FlexFrame_ID} AND tfb.Booking_Status='REQUESTED' AND tff.FlexFrame_Status='ACTIVE';`
    console.log(query);
    con.query(query, (err, rows) => {
        if (err) throw err;
        res.send(rows);
    });
});
module.exports = router;