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

            // Update only tbl_flexframe if Status_Login is not 'Request'
            let query3 = `UPDATE tbl_login SET Status_Login='DEACTIVE' WHERE Login_ID='${Login_ID}';`;                
            console.log(query3);
            con.query(query3, (err) => {
                if (err) {
                    return res.status(500).send({ message: 'Error updating tbl_flexframe', error: err });
                }

                res.send({ message: 'Success' });
            });
});

module.exports = router;
