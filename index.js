const express = require('express')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 3000
app.use(cors())
app.get('/',(req,res)=>{
    res.send('users server is available')
})

const users =[
    {id:1, name:'sabana', email: 'sabab@gmail.com'},
     {id:2, name:'sabnoor', email: 'sabnoor@gmail.com'},
      {id:3, name:'sabila', email: 'sabila@gmail.com'},
       {id:4, name:'safa', email: 'safa@gmail.com'},
]

app.get('/users',(req,res)=>{
res.send(users)
})

app.listen(port,()=>{
    console.log(`Users server started on Port : ${port}`)
})