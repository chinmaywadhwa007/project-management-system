// this is just the enttry from for now where we just import diff file form other folders

// this is the open the file for  all the diff folder and file
import dotenv from "dotenv"
dotenv.config({
    path: "./.env"
})
import app from './app.js'
import express from 'express'
const port = 3000
//  this is the routes not the api where we follow it to connect the browser
// and get use when we have to show some thing to browser 
// /api/v1 called the endpoint of the api  

let myUserName = process.env.port || 3000
console.log("values:", myUserName);
app.listen(3000, () => {
    console.log("server is runnning at the http://localhost:3000");

})

console.log("backend project started here with rbac");

