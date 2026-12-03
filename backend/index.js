const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/taskdb")
  .then(() => {
    console.log("connnect ho gya");
  })
  .catch((err) => console.log("error", err));

const taskSchema = new mongoose.Schema(
  {
    taskname: { type: String, required: true, trim: true, MaxLength: 200 },
    discription: { type: String, trim: true, MaxLength: 300 },
    dueDate: { type: Date, default: Date.now() },
    priority: {
      type: String,
      Enumerator: ["low", "medium", "high"],
      default: "medium",
    },
  },
  { timestamps: true },
);

const Task = mongoose.model("task", taskSchema);

// Task.create({
//   taskname: 'complete nodee',
//   discription: 'nothing',
// })

app.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post("/", async (req, res) => {
  try {
    await Task.create(req.body);
    res.status(201).json({ mess: "save data" });
  } catch (error) {
    res.status(400).json({ mess: "failes to save", error: error.message });
  }
});


app.delete('/:id', async (req, res)=>{
  try{
    await Task.findByIdAndDelete(req.params.id)
    res.status(200).json({mess: 'task deleted'})
  } catch(error){
    res.status(400).json({mess: 'not del task' , error: error.message})
  }
})


app.put('/:id',  async (req, res)=>{
  try{
    await Task.findByIdAndUpdate(req.params.id, req.body, {new: true})
    res.status(200).json({mess: 'edot data'})
  } catch(error){
    res.status(400).json({mess: 'cant edit' , error: error.message})
  }
})



app.listen(PORT, () => {
  console.log(`server run at ${PORT}`);
});
