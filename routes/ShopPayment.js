var express = require('express');
var router = express.Router();
var mysql = require('mysql');
var nodemailer = require('nodemailer');

var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_flexpoint"
});

/* POST request to handle payment */
router.post('/', function (req, res, next) {
    let FlexMaking_ID = req.body.FlexMaking_ID;
    let Login_ID = req.body.Login_ID;

    console.log("Received login ID:", Login_ID);
    console.log("Received ID:", FlexMaking_ID);

    let query = `SELECT * FROM tbl_flexshopowner tfso INNER JOIN tbl_flexmaking tfm ON tfso.FlexShop_ID=tfm.FlexShop_ID 
INNER JOIN tbl_customer tc ON tc.Login_ID=tfm.Customer_ID INNER JOIN tbl_location tl ON tfso.FlexShop_Location = tl.Location_ID 
INNER JOIN tbl_flexmaterial tm ON tm.FlexMaterial_ID=tfm.FlexMaterial_ID INNER JOIN tbl_district td ON td.District_ID = tl.District_ID 
INNER JOIN tbl_login tlog ON tlog.Login_ID=tc.Login_ID WHERE tfm.FlexMaking_ID=${FlexMaking_ID};`
    con.query(query, [Login_ID], (err, rows) => {
        if (err) {
            console.error("Error fetching patient details:", err);
            return res.status(500).json({ error: "Internal server error" });
        }

        if (rows.length === 0) {
            return res.status(404).json({ error: "Patient not found" });
        }

        let name = rows[0].Customer_Name;
        let email = rows[0].Customer_Email;
        let ShopOwner_name = rows[0].FlexShopOwner_Name;
        let Payment_Date = new Date();
        let Payment_Status = "PAID";
        let Payment_Amount = rows[0].Amount;
        let Type_ID = rows[0].FlexMaking_ID;
        let Payment_Type = "FlexMaking";

        let strquery = `INSERT INTO tbl_payment (Payment_Type,Type_ID,Payment_Amount,Payment_Date, Payment_Status) VALUES(?, ?, ?, ?, ?)`;

        con.query(strquery, [Payment_Type, Type_ID, Payment_Amount, Payment_Date, Payment_Status], (err, result) => {
            if (err) {
                console.error("Error inserting payment data:", err);
                return res.status(500).json({ error: "Internal server error" });
            }
            let query3 = `UPDATE tbl_flexmaking SET Status='PAID' WHERE FlexMaking_ID='${FlexMaking_ID}';`;                
            console.log(query3);
            con.query(query3, (err) => {
                if (err) {
                    return res.status(500).send({ message: 'Error updating tbl_flexframe', error: err });
                }
            });

            console.log("Payment inserted successfully.");

            con.query(`SELECT Username FROM tbl_login WHERE Login_ID = ?`, [Login_ID], (err, rows) => {
                if (err) {
                    console.error("Error selecting username:", err);
                    return res.status(500).json({ error: "Internal server error" });
                }

                console.log("Booking status updated to paid");

                // Send email confirmation
                const transporter = nodemailer.createTransport({
                    host: "smtp.gmail.com",
                    port: 587,
                    secure: false,
                    auth: {
                        user: "raihankrasily2020@gmail.com", // Replace with env variable
                        pass: "ruow nqmv idqk oveb" // Replace with env variable
                    }
                });

                const mailOptions = {
                    from: 'FlexPoint <flexpoint@gmail.com>',
                    to: email,
                    subject: "Payment Confirmation",
                    html: `
                        <p>Dear <strong>${name}</strong>,</p>
                        <p>We are pleased to inform you that your payment for FlexPoint has been successfully processed. Your transaction details are as follows:</p>
                        <ul>
                            <li><strong>Appointment Date:</strong> ${Payment_Date}</li>
                            <li><strong>Shop Owner Name :</strong> ${ShopOwner_name}</li>
                            <li><strong>Amount Paid:</strong> ₹${Payment_Amount}</li>
                            <li><strong>Payment Status:</strong> Paid</li>
                        </ul>
                        <p>Thank you for choosing FlexPoint . If you have any questions, please contact us at <strong>8590559195</strong>.</p>
                        <br>
                        <p>We look forward to providing you with the best dental care!</p>
                        <br>
                        <p>Best regards,<br><strong>FlexPoint</strong></p>`
                };

                transporter.sendMail(mailOptions, (err, info) => {
                    if (err) {
                        console.error("Error sending email:", err);
                        return res.status(500).json({ error: "Email not sent" });
                    }
                    console.log("Email sent:", info.response);
                    return res.status(200).json({ message: 'Success' });
                });
            });
        });
    });
});

module.exports = router;