const express = require("express")
const route =  express.Router()
const getUser =  require("../controllers/productController")

route.get("/", getUser)

module.exports  = route 
