const express=require('express');
const app=express()
const PORT=3000
app.use(express.json())
//-----------------------DATA------------------------
const userRouteur = require("./routes/userroutes");
app.use(userRouteur);
//---------------------Ecoute du serveur----------------------
app.listen(PORT,()=>{
    console.log(`Serveur sur le port ${PORT}`)})
