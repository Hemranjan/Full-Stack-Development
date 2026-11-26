const express = require("express");
const app = express();

const port = 8080;
app.use(express.urlencoded({extended:true}));  // Middleware to parse HTML form data
app.use(express.json());  // Middleware to parse JSON data

app.listen(port, () => {
    console.log('listening to port ${port}');
})

app.get("/register", (req,res) => {

    let {user,password} = req.query;  //get query ke form me data request karta hai.
    res.send(`standard GET response. Welcome ${user}`);
})

app.post("/register", (req,res) => {
    let {user,password} = req.body;  //post body ke form me req ya res karta hai.
    res.send(`standard POST response. Welcome ${user}`);
})
