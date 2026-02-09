let express = require("express")
const Enquirymodelschema = require("../../models/Enquirymodelscema")
let app = express()
app.use(express.json())


let Enquiryinsert = (req,res) =>{
    let {name,email,phone,message} = req.body
    let enquiry = Enquirymodelschema({
        name:name,
        email:email,
        phone:phone,
        message:message
    })
    enquiry.save().then(() => {
        res.send("data inserted successfull")
    }).catch((err) => {
        res.send({
            status:0,
            message:"error in data saved",
            Error:err.message
        })
    })
}

let Enquirylist = async (req,res) => {
    let enquiryList = await Enquirymodelschema.find()
    res.send({status:1, message:"all enquirylist data",enquiryList: enquiryList})
}

let EnquiryDelete = async (req,res) => {
    let delId = req.params.id
    let enquirydlt = await Enquirymodelschema.findByIdAndDelete({_id: delId})
    res.send({status:1, message:"enquiry data deleted",enquirydlt:enquirydlt})
}

let Findsingleone = async (req,res) => {
    let singleid = req.params.id
    let singledata = await Enquirymodelschema.findOne({_id: singleid})
    res.send({status:1, message:"single enquiry data",singledata:singledata})
}

let Enquiryupdate = async (req, res) => {
    let enquiryupd = req.params.id
    let {name, email, phone, message} = req.body
    objudt = {name, email, phone, message}
    let enquiryudt = await Enquirymodelschema.updateOne({ _id: enquiryupd}, objudt)
    res.send({status:1, message:"enquiry data updated",enquiryudt:enquiryudt})
}

module.exports = {Enquiryinsert, Enquirylist, EnquiryDelete, Enquiryupdate, Findsingleone};