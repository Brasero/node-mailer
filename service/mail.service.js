import nodemailer from "nodemailer"
// import dotenv from "dotenv";
// if (!process.env.NODE_ENV || process.env.NODE_ENV !== "production") {
//  dotenv.config({
//   path: [".env", ".env.dev"]
//  })
// }

const {
 MAIL_HOST,
 MAIL_PORT,
 IS_SECURE,
 MAIL_USER,
 MAIL_PASSWORD,
 MAIL_SERVICE
} = process.env


const transporter = nodemailer.createTransport({
 service: MAIL_SERVICE,
 host: MAIL_HOST,
 port: MAIL_PORT,
 secure: IS_SECURE === "true",
 auth: {
  user: MAIL_USER,
  pass: MAIL_PASSWORD
 }
})

export function composeMail(from, to, subject, text, html = "") {
 return {
  from,
  to,
  subject,
  text,
  html
 }
}

export async function sendEmail(mail) {
 const mailInfo = await transporter.sendMail(mail)
 console.log(mailInfo)
 return mailInfo;
}

export default transporter;