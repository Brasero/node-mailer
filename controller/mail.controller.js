import {composeMail, sendEmail} from "../service/mail.service.js";
import {generateValidationCode} from "../service/crypto.service.js";

export function sendMailTo(req, res) {
 const {from, to, subject, text, html} = req.body
 
 if (!from || !to || !subject || (!text && !html)) {
  return res
   .status(403)
   .send(`Can't send email, missing content, please make sure to provide all the following body params :
  'from', 'to', 'subject' and optionally: 'text' or/and 'html'`)
 }
 
 const mail = composeMail(from, to, subject, text, html);
 sendEmail(mail)
  .then((mailInfo) => {
   console.log(mailInfo)
   res
    .status(200)
    .send(mailInfo)
  })
  .catch((e) => {
   onError(e, res)
  })
}

export function sendValidationEmailTo(req,res) {
 const {from, to, subject, contentText, baseUrl, actionText} = req.body
 
 if (!from || !to || !subject || !contentText || !baseUrl || !actionText) {
  return res
   .status(403)
   .send(`Can't send email, missing content, please make sure to provide all the following body params :
  'from', 'to', 'subject', 'contentText', 'baseUrl', 'actionText'`)
 }
 
 const validationCode = generateValidationCode()
 const html = `${contentText}<br/> <a href="${baseUrl}/${validationCode}">${actionText}</a><br/> Ou copié collé le lien suivant : ${baseUrl}/${validationCode}`;
 
 const email = composeMail(from, to, subject, contentText, html)
 sendEmail(email)
  .then((mailInfo) => {
   if (mailInfo.accepted.length > 0) {
    return res.status(200).send(validationCode)
   }
   return res.status(500).send('Something went wrong please try again')
  })
  .catch((e) => {
   onError(e, res)
  })
}

function onError(e, res) {
 console.error(e)
 res.status(500).send("Internal server error.")
}