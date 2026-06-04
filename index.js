const express = require("express")
const errorHandler = require("./middleware/errorHandler.js")
const dotenv = require("dotenv").config()
const connectDB = require("./config/db.js")
const app = express()
const port = process.env.PORT || 3000

connectDB()

app.use(express.json())

app.use("/api/contacts" , require("./routes/contactRoute.js"))
app.use("/api/users" , require("./routes/userRoute.js"))


app.use(errorHandler)


app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})