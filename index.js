const express = require('express')
const app = express()
const port = 3200
const students = [
    {
        id: 1,
        name: 'Felix',
        department: 'Web development',
        age:18
    },
    {
        id: 2,
        name: 'Gafar',
        department: 'Cyber security',
        age:18
    },
    {
        id: 3,
        name: 'Emmanuel',
        department: 'Hacker',
        age:18
    },
    {
        id: 3,
        name: 'Islamiyyah',
        department: 'Social Engineering ',
        age:18
    },
    {
        id: 4,
        name: 'Nurudeen',
        department: 'Pen Tester ',
        age:18
    },
    {
        id: 5,
        name: 'Temi',
        department: 'Artifcial Intelligence ',
        age:18
    }

   
]

app.get("/home", (req, res) => {
  res.send("Welcome to my Express server");
});


app.listen(port,()=>{
    console.log(`Server is running port${port}`);
    
})

app.get('/api',(req, res)=>{
    res.json(students)
})


