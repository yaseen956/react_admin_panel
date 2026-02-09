import { Button, Textarea, Label, TextInput } from "flowbite-react";
import Enquirylist from "./enquiry/Enquirylist";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
export default function Enquiry() {

  let [enquiryList, setenquirylist] = useState([])
  let [formData, setformdata] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    _id: ''
  })

  let saveEnquiry = (e) => {

    alert("Enquiry saved")

    e.preventDefault()
    // let formData = { 
    //   name:e.target.name.value,
    //   email:e.target.email.value,
    //   phone:e.target.phone.value,
    //   message:e.target.message.value
    // }
    if (formData._id) {
      axios.put(`http://localhost:8000/api/website/enquiry/update/${formData._id}`, formData)
        .then((res) => {
          toast.success("Enquiry updated successfully")
          setformdata({
            name: '',
            email: '',
            phone: '',
            message: '',
            _id: ''
          })
          getallenquiry() // refresh the list after update
        })
    }
    else {
      axios.post(`http://localhost:8000/api/website/enquiry/insert`, formData)
        .then((res) => {
          console.log(res);
          toast.success("Enquiry send successfully")
          setformdata({
            name: '',
            email: '',
            phone: '',
            message: ''
          })
        })
    }
  }
  let getallenquiry = () => {
    axios.get(`http://localhost:8000/api/website/enquiry/view`)
      .then((res) => {
        return res.data
      })
      .then((finaldata) => {
        if (finaldata.status)
          setenquirylist(finaldata.enquiryList)
      })
  }
  let getvalue = (e) => {
    let inputname = e.target.name
    let inputvalue = e.target.value
    let oldData = { ...formData }

    oldData[inputname] = inputvalue
    setformdata(oldData)
  }
  useEffect(() => {
    getallenquiry()
  }, [])
  return (
    <div>
      <ToastContainer />
      <h1 className='text-[40px] text-center py-6 font-bold'>User Enquiry</h1>
      <div className='grid grid-cols-[30%_auto] justify-center gap-10'>
        <div className='bg-gray-200 p-4'>
          <h2 className='text-[20px] font-bold'>Enquiry Form</h2>
          <form action="" onSubmit={saveEnquiry}>
            <div className='py-3'>
              <Label htmlFor="name">Your Name </Label>
              <TextInput type="text" name="name" value={formData.name} onChange={getvalue} placeholder="Enter Your Name" required />
            </div>
            <div className='py-3'>
              <Label htmlFor="email">Your Email </Label>
              <TextInput type="email" name="email" value={formData.email} onChange={getvalue} placeholder="Enter Your Email" required />
            </div>
            <div className='py-3'>
              <Label htmlFor="phone" >Your phone </Label>
              <TextInput type="text" name="phone" value={formData.phone} onChange={getvalue} placeholder="Enter Your phone" required />
            </div>
            <div className='py-3'>
              <Label htmlFor="message">Your Message</Label>
              <Textarea placeholder="message" name="message" value={formData.message} onChange={getvalue} required rows={4} />
            </div>
            <div className="py-3">
              <Button type="submit" className="py-4">
                {formData._id ? "Update" : "Save"}
              </Button>

            </div>
          </form>
        </div>
        <Enquirylist data={enquiryList} getallenquiry={getallenquiry} Swal={Swal} setformdata={setformdata} />
      </div>
    </div>

  );
}