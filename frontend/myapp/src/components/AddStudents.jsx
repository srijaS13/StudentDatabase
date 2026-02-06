import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function AddStudents(){

  const [form,setForm] = useState({
    name:"",
    age:"",
    course:""
  })

  const navigate = useNavigate()

  const handleChange = e =>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSubmit = async e =>{
    e.preventDefault()
    await axios.post("http://localhost:5000/students",form)
    navigate("/list")
  }

  return(
    <div className="container">
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange}/>
        <input name="age" placeholder="Age" onChange={handleChange}/>
        <input name="course" placeholder="Course" onChange={handleChange}/>
        <button>Add Student</button>
      </form>
    </div>
  )
}

export default AddStudents
