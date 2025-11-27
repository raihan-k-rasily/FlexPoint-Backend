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
    let file_FlexImage = req.body.file_FlexImage;
    let txt_Amount=req.body.txt_Amount ;
    let FlexMaking_ID = req.body.FlexMaking_ID;

            // Update only tbl_flexframe if Status_Login is not 'Request'
            let query3 = `UPDATE tbl_flexmaking SET Status='ACCEPTED',Amount='${txt_Amount}',Flex_Image='${file_FlexImage}' WHERE FlexMaking_ID='${FlexMaking_ID}';`;                
            console.log(query3);
            con.query(query3, (err) => {
                if (err) {
                    return res.status(500).send({ message: 'Error updating tbl_flexframe', error: err });
                }
                res.send({ message: 'Success' });
            });
});

module.exports = router;
