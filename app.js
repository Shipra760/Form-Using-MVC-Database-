const express = require("express")
const app =  express()
const userModel = require("./model/user")
const dbConnection = require("./config/db")
app.set('view engine','ejs')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))
app.get("/",(req,res)=>{
res.render('index')
})

app.post("/form-data",(req,res)=>{
    console.log(req.body)
    res.send("Data recieved")
})


app.get("/register",(req,res)=>{
    res.render("register")
})

app.post("/register",async(req,res)=>{

    const {username,email,password} = req.body
   const userdata =  await userModel.create({
        username:username,
        password:password,
        email:email
    })
   console.log(userdata)
   res.send("User Registered")
})

    app.get("/update-user",async(req,res)=>{
      await userModel.findOneAndUpdate({
            username:"a"
        },{
            email:"d@d.com"
        })
        res.send("User updated")
    })
    app.get("/delete-user",async(req,res)=>{
        await userModel.findOneAndUpdate({
           username:"a" 
        })
        res.send("User Deleted")
    })

app.listen(3000,()=>{
    console.log("Server is running at port 3000")
})