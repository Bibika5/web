const express = require("express")
const app = express()

app.set()

app.get("/Bibika",(req,res)=> {
res.send("this is homepage")
})
app.get("/homepage",(req,res)=>{
    res.render("homepage")
})


app.listen(3000,function(){
    console.log("server running on 3000 port")
})



