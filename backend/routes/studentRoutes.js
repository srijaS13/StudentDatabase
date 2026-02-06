const router = require("express").Router()
const Student = require("../models/student")

// GET all
router.get("/", async (req,res)=>{
  const data = await Student.find()
  res.json(data)
})

// ADD
router.post("/", async (req,res)=>{
  const newStudent = new Student(req.body)
  await newStudent.save()
  res.json(newStudent)
})

// DELETE
router.delete("/:id", async (req,res)=>{
  await Student.findByIdAndDelete(req.params.id)
  res.json({msg:"Deleted"})
})

// GET ONE
router.get("/:id", async (req,res)=>{
  const data = await Student.findById(req.params.id)
  res.json(data)
})

// UPDATE
router.put("/:id", async (req,res)=>{
  await Student.findByIdAndUpdate(req.params.id, req.body)
  res.json({msg:"Updated"})
})

module.exports = router
