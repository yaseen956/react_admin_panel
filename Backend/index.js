let express = require("express")
let mongoose = require("mongoose")
let cors = require("cors")
let app = express()
require("dotenv").config();
const Enquiryrouting = require("./App/routing/web/Enquiryrouting")
app.use(cors());
app.use(express.json())
//routes
app.use("/api/website/enquiry",Enquiryrouting)
//http://localhost:8000/api/website/enquiry


mongoose.connect(process.env.DBURL).then(()=>{
    console.log("mongodb connected successfull")
    app.listen(process.env.PORT,()=>{
        console.log("server listening on "+ process.env.PORT) //http://localhost:8000
    })
})