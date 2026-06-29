import express from 'express'
const app =express()



// api routes will  go here from now 
app.get("/api/v1", (req, res) => {
    res.send("hello world")
})

















export default app