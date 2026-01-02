import nodemailer from 'nodemailer';
import 'dotenv/config';

export const emailVerify = async (token, email) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS
            }
        }); // setting up mail credential 
        const mailConfig = {
            from: process.env.MAIL_USER,
            to: email,
            subject: "Email Verification",
            text: `Hi! there, You have reccently visited our website and entered your email. Please follow the link to verify the email. HTTP://localhost:3000/verify/${token} Thanks`
        }; // mail content and other details
        const info = await transporter.sendMail(mailConfig);
        console.log("Email Send Successfully");
        return info;
    } catch (error) {
        console.error("Error sending email:", error);
        return error;
    }
}