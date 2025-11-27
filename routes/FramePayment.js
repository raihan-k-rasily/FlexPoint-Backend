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
    let FrameBooking_ID = req.body.FrameBooking_ID;
    let Login_ID = req.body.Login_ID;

    console.log("Received login ID:", Login_ID);
    console.log("Received ID:", FrameBooking_ID);

    let query = `SELECT * FROM tbl_flexframeowner tffo INNER JOIN tbl_flexframe tff ON tff.Login_ID = tffo.Login_ID 
    INNER JOIN tbl_framebooking tfb ON tfb.FlexFrame_ID=tff.FlexFrame_ID INNER JOIN tbl_customer tc ON tc.Login_ID=tfb.Login_ID
    INNER JOIN tbl_location tl ON tc.Customer_Location = tl.Location_ID INNER JOIN tbl_district td ON td.District_ID = tl.District_ID
    INNER JOIN tbl_login tlog ON tlog.Login_ID=tc.Login_ID  
    WHERE tfb.FrameBooking_ID=${FrameBooking_ID};`
    con.query(query, [Login_ID], (err, rows) => {
        if (err) {
            console.error("Error fetching patient details:", err);
            return res.status(500).json({ error: "Internal server error" });
        }

        if (rows.length === 0) {
            return res.status(404).json({ error: "Patient not found" });
        }

        let FlexFrame_ID = rows[0].FlexFrame_ID;
        let name = rows[0].Customer_Name;
        let email = rows[0].Customer_Email;
        let FrameOwner_name = rows[0].FlexFrameOwner_Name;
        let Payment_Date = new Date();
        let Payment_Status = "PAID";
        let Payment_Amount = rows[0].Booking_Amount;
        let Type_ID = rows[0].FrameBooking_ID;
        let Payment_Type = "FrameBooking";

        let strquery = `INSERT INTO tbl_payment (Payment_Type,Type_ID,Payment_Amount,Payment_Date, Payment_Status) VALUES(?, ?, ?, ?, ?)`;

        con.query(strquery, [Payment_Type, Type_ID, Payment_Amount, Payment_Date, Payment_Status], (err, result) => {
            if (err) {
                console.error("Error inserting payment data:", err);
                return res.status(500).json({ error: "Internal server error" });
            }
            let query4 = `UPDATE tbl_framebooking SET Booking_Status='PAID' WHERE FrameBooking_ID='${FrameBooking_ID}';`;                
            console.log(query4);
            con.query(query4, (err) => {
                if (err) {
                    return res.status(500).send({ message: 'Error updating tbl_flexframe', error: err });
                }
            });
            let query3 = `UPDATE tbl_flexframe SET FlexFrame_Status='RENTED' WHERE FlexFrame_ID='${FlexFrame_ID}';`;                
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
                            <li><strong>Payment Date:</strong> ${Payment_Date}</li>
                            <li><strong>Frame Owner Name :</strong> ${FrameOwner_name}</li>
                            <li><strong>Amount Paid:</strong> ₹${Payment_Amount}</li>
                            <li><strong>Payment Status:</strong> Paid</li>
                        </ul>
                        <p>Thank you for choosing FlexPoint . If you have any questions, please contact us at <strong>8590559195</strong>.</p>
                        <br>
                        <p>We look forward to providing you with the best dental care!</p>
                        <br>
                        <p>Best regards,<br><strong>SmileCare Dental Clinic</strong></p>`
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