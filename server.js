import express from "express";
import router from "./router/index.js";
import cors from "cors"

// if (!process.env.NODE_ENV || process.env.NODE_ENV !== "production"){
//  import("dotenv").then(dotenv => {
//   dotenv.config({
//    path: ["./.env", "./.env.dev"]
//   });
//  })
// }


const {API_PORT, API_HOST} = process.env

const app = express();

app.set("port", API_PORT);
app.set("host", API_HOST);
app.use(express.urlencoded({extended: false}))
app.use(express.raw());
app.use(express.json());
app.use(cors({
 origin: "*"
}))

app.use("/", router);

app.listen(API_PORT, () => {
 console.log(`API MAILER running at http://${API_HOST}:${API_PORT}`)
})