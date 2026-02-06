import { BrowserRouter, Routes, Route } from "react-router-dom"
import AddStudent from "./components/AddStudents"
import StudentList from "./components/StudentList"
import EditStudent from "./components/EditStudent"
import './App.css'
function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddStudent/>}/>
        <Route path="/list" element={<StudentList/>}/>
        <Route path="/edit/:id" element={<EditStudent/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
