import axios from "axios";
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { toast, ToastContainer } from "react-toastify";
// import Swal from 'sweetalert2'
export default function Enquirylist({ data, getallenquiry, Swal, setformdata }) {
  let deleteRow = (delid) => {
    // stylus alert for confirmation before delete
    Swal.fire({
      title: "Do you want to delete the data?",
      showDenyButton: true,
      confirmButtonText: "Yes",
      denyButtonText: "No"
    }).then((result) => {
      if (result.isConfirmed) {
        // delete api call
        axios.delete(`http://localhost:8000/api/website/enquiry/delete/${delid}`)
          .then((res) => {
            toast.success("Enquiry deleted successfully")
            getallenquiry() // to refresh the list after delete
          })
        Swal.fire('Deleted!', 'Enquiry has been deleted', 'success')
      } else if (result.isDenied) {
        Swal.fire('Changes are not saved', 'Enquiry is safe', 'info')
      }
    });

  }

  let editRow = (editid) => {
    axios.get(`http://localhost:8000/api/website/enquiry/single/${editid}`)
      .then((res) => {
        let data = res.data
        setformdata(data.singledata);
      })
  }
  return (
    <div className='bg-gray-200 p-4 mb-4'>
      <ToastContainer />
      <h2 className="text-[20px] font-bold ">Enquiry list</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Sr num</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>message</TableHeadCell>
              <TableHeadCell>
                Delete
              </TableHeadCell>
              <TableHeadCell>
                Edit
              </TableHeadCell>
              <TableHeadCell>
                <span className="sr-only">Delete</span>
              </TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody className="divide-y">
            {
              data.length >= 1 ?
                data.map((item, index) => {
                  return (
                    <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.email}</TableCell>
                      <TableCell>{item.phone}</TableCell>
                      <TableCell>{item.message}</TableCell>
                      <TableCell>
                        <button onClick={() => deleteRow(item._id)} className="font-medium text-red-600 hover:underline" >delete</button>
                      </TableCell>
                      <TableCell>
                        <button onClick={() => editRow(item._id)} className="font-medium text-blue-600 hover:underline">Edit</button>
                      </TableCell>
                    </TableRow>
                  )
                })
                :
                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                  <TableCell colSpan={7} className="text-center">
                    No data found
                  </TableCell>
                </TableRow>
            }
          </TableBody>
        </Table>

      </div>
    </div>
  )
}
