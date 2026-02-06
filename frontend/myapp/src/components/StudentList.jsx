import { useEffect,useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function StudentList(){

  const [students,setStudents] = useState([])
  const navigate = useNavigate()

  const loadData = async ()=>{
    const res = await axios.get("http://localhost:5000/students")
    setStudents(res.data)
  }

  useEffect(()=>{
    loadData()
  },[])

  const deleteStudent = async(id)=>{
    await axios.delete(`http://localhost:5000/students/${id}`)
    loadData()
  }

  return(
    <div className="container">
      <h2>Student List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s=>(
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={()=>navigate(`/edit/${s._id}`)}>Edit</button>
                <button onClick={()=>deleteStudent(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  )
}

export default StudentList
