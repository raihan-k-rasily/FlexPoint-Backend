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

    // Query to check current status
    let checkStatusQuery = `SELECT l.Status_Login,l.Login_ID FROM tbl_login l INNER JOIN tbl_flexframe ff ON l.Login_ID = ff.Login_ID WHERE ff.FlexFrame_ID = '${FlexFrame_ID}';`;
    
    console.log(checkStatusQuery);

    con.query(checkStatusQuery, (err, result) => {
        if (err) {
            return res.status(500).send({ message: 'Database error', error: err });
        }

        if (result.length === 0) {
            return res.status(404).send({ message: 'Login_ID not found' });
        }

        let currentStatus = result[0].Status_Login;
        let Login_ID = result[0].Login_ID;
        console.log(currentStatus);

        if (currentStatus === 'REQUESTED') {
            // Update both tbl_login and tbl_flexframe
            let query1 = `UPDATE tbl_login SET Status_Login='ACTIVE' WHERE Login_ID='${Login_ID}';`;
            let query2 = `UPDATE tbl_flexframe SET FlexFrame_Status='ACCEPTED' WHERE FlexFrame_ID='${FlexFrame_ID}';`;
            console.log(query1);
            console.log(query2);

            con.query(query1, (err) => {
                if (err) {
                    return res.status(500).send({ message: 'Error updating tbl_login', error: err });
                }

                con.query(query2, (err) => {
                    if (err) {
                        return res.status(500).send({ message: 'Error updating tbl_flexframe', error: err });
                    }

                    res.send({ message: 'Success' });
                });
            });
        } else {
            // Update only tbl_flexframe if Status_Login is not 'Request'
            let query3 = `UPDATE tbl_flexframe SET FlexFrame_Status='ACCEPTED' WHERE FlexFrame_ID='${FlexFrame_ID}';`;                
            console.log(query3);
            con.query(query3, (err) => {
                if (err) {
                    return res.status(500).send({ message: 'Error updating tbl_flexframe', error: err });
                }

                res.send({ message: 'Success' });
            });
        }
    });
});

module.exports = router;
