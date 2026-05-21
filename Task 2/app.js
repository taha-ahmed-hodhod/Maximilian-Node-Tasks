const express = require('express');

const app = express();
app.use("/about" , (req, res, next) => {
    console.log("middleware 2 is running");
    res.send("<h1>Hello About mr Taha</h1>");
});
app.use("/" , (req, res, next) => {
    res.send("<h1>Hello mr Taha</h1>");
    console.log("middleware 1 is running");
});



app.listen(3001);