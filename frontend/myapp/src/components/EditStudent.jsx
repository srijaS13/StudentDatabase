import { useEffect,useState } from "react"
import axios from "axios"
import { useNavigate,useParams } from "react-router-dom"

function EditStudent(){

  const {id} = useParams()
  const navigate = useNavigate()

  const [form,setForm] = useState({
    name:"",
    age:"",
    course:""
  })

  useEffect(()=>{
    loadOne()
  },[])

  const loadOne = async()=>{
    const res = await axios.get(`http://localhost:5000/students/${id}`)
    setForm(res.data)
  }

  const handleChange = e =>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleUpdate = async e =>{
    e.preventDefault()
    await axios.put(`http://localhost:5000/students/${id}`,form)
    navigate("/list")
  }

  return(
    <div className="container">
      <h2>Edit Student</h2>

      <form onSubmit={handleUpdate}>
        <input name="name" value={form.name} onChange={handleChange}/>
        <input name="age" value={form.age} onChange={handleChange}/>
        <input name="course" value={form.course} onChange={handleChange}/>
        <button>Update</button>
      </form>
    </div>
  )
}

export default EditStudent
