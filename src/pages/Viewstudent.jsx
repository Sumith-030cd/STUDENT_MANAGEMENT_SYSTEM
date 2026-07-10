import React,{useEffect, useState} from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'
const Viewstudent = () => {
  const [students,setStudents] = useState([])
  const navigate = useNavigate()
  function fetchData(){
    axios.get("http://localhost:3000/users")
    .then(x=>setStudents(x.data))
    .catch(err=>console.log(err))
  }
useEffect(()=>{
  fetchData()
},[])

function handleUpdate(id){
  navigate(`/updatestudent/${id}`)
}
  return (
    <>
    <center>
        <Navbar/>
        <h2>Student List</h2>
        {students.map((x)=>{
          return <div>
            <h3>Name: {x.name}</h3>
            <p><b>Email :</b> {x.email}</p>
            <p><b>Mobile:</b> {x.mobile}</p>
            <p><b>Department:</b> {x.department}</p>
            <p><b>Course:</b> {x.course}</p>
            <button onClick={()=>{handleUpdate(x.id)}}>Edit</button>
            <button>Delete</button>
          </div>
        })}
    </center>
    </>
  )
}

export default Viewstudent