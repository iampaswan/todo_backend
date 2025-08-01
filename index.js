//ToDo api
const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const dotenv = require('dotenv')

const PORT = process.env.PORT || 4000
const app = express()
app.use(express.json())
dotenv.config()


const tdSchema = require('./models/models')
const tdRoutes = require("./routes/routes")


mongoose.connect(process.env.MONGO_URI,
    {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log("MongoDB is Connected")
    })
    .catch((error) => {
        console.log("Error occur during Database connections", error)
    })


app.use('/',tdRoutes)


app.listen(process.env.PORT, () => {
    console.log(`ToDo api server started at port ${PORT}`)
})