import React,{useState} from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'


const Addstudent = () => {
     const [name,setName]=useState("")
     const [email,setEmail] =useState("")
     const [mobile,setMobile]=useState("")
     const [department,setDepartment]=useState("")
     const [course,setCourse]=useState("")
     const navigate= useNavigate()

     function handlefroum(e){
      e.preventDefault()
      const data = {name,email,mobile,department,course}
      axios.post("http://localhost:3000/users",data)
      .then(()=>{
        toast.success("Student added...")
        setName("")
        setEmail("")
        setMobile("")
        setDepartment("")
        setCourse("")
        navigate("/viewstudent")
      })
      .catch(err=>toast.error("Failed to Add.....:("))
     }



  return (
    <>
    <Navbar/>
    <center><h2>Add Student </h2></center>
<center>
    <form onSubmit={handlefroum}>
        <input type="text"
         placeholder='Enter Name'
          required
        value={name}
        onChange={(e)=>{setName(e.target.value)}}
        />
        <br />


        <input type="text" 
        placeholder='Enter E-mail'  
        required
        value={email}
        onChange={(e)=>{setEmail(e.target.value)}}
        /> <br />


        <input type="text" 
        placeholder='Enter Mobile no ' 

        value={mobile}
        onChange={(e)=>{setMobile(e.target.value)}}
        /><br />


        <input type="text" 
        placeholder='Department'
        value={department}
        onChange={(e)=>{setDepartment(e.target.value)}}
        /><br />

        <input type="text " 
        value={course}
        onChange={(e)=>{setCourse(e.target.value)}}
        /><br />
        
        <button>Add</button>

    </form>
</center>
    </>
  )
}

export default Addstudent