const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/**
 * SMTP TRANSPORTER (Titan Mail)
 */
const transporter = nodemailer.createTransport({
    host: "smtp.titan.email",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/**
 * SUBSCRIBE ROUTE
 */
app.post("/subscribe", async (req, res) => {
    const { name, email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    try {
        await transporter.sendMail({
            from: `"Unli Providence" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Your Free Resource 🎁",
            html: `
                <div style="font-family:Arial">
                    <h2>Hi ${name || "there"} 👋</h2>
                    <p>Thanks for subscribing!</p>
                    <p>Here is your free resource:</p>
                    <a href="YOUR_LINK_HERE" target="_blank">
                        Download Here
                    </a>
                </div>
            `
        });

        return res.json({
            success: true,
            message: "Email sent successfully!"
        });

    } catch (error) {
        console.error("Email error:", error);
        return res.status(500).json({
            success: false,
            message: "Email failed"
        });
    }
});

/**
 * START SERVER
 */
app.listen(3000, () => {
    console.log("Server running on port 3000 🚀");
});