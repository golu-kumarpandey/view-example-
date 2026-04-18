const  express = require("express")
const app = express()
const userRoute = require("./routers/productRoute")
const path =  require("path")


app.set('view engine', 'ejs');
 app.set('views', "./views")
app.use("/viewuser", userRoute)

app.listen(3001, ()=>{
    console.log("view server started")
})

