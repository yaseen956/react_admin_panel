let express =  require("express");
const {Enquiryinsert, Enquirylist, EnquiryDelete, Enquiryupdate, Findsingleone} = require("../../controller/web/Enquirycontroller");
let Enquiryrouting = express.Router()

Enquiryrouting.post("/insert",Enquiryinsert)
Enquiryrouting.get("/view", Enquirylist)
Enquiryrouting.delete("/delete/:id",EnquiryDelete)
Enquiryrouting.get("/single/:id", Findsingleone)
Enquiryrouting.put("/update/:id", Enquiryupdate)

module.exports = Enquiryrouting;
