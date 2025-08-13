const express=require("express");
const app=express();

// console.dir(app);

let port=8080;

app.listen(port,()=>{
    console.log(`app is listening on port ${port}`); 
});

app.get("/",(req,res)=>{
    res.send("hello i am root");
})

app.get("/apple",(req,res)=>{
    res.send("you contacted apple path");
})

app.get("/orange",(req,res)=>{
    res.send("you contacted orange path");
})

// app.get("*",(req,res)=>{
//     res.send("this path doesn't exist");
// })
// app.get('/:anything', (req, res) => {
//     res.send("this path doesn't exist");
// });

app.get("/search",(req,res)=>{
    console.log(req.query);
    res.send("no results");
})
// app.use((req,res)=>{
//     // console.log(req);
//     console.log("request is received");
//     // res.send("this is a basic response");
//     res.send({
//         name:"apple",
//         color:"red"
//     });
// })

