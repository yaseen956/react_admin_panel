let mongoose = require("mongoose")

modelschema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    }

})

let Enquirymodelschema = mongoose.model("reactserverdata" , modelschema)
module.exports = Enquirymodelschema;