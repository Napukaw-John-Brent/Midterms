var express = require('express');
var app = express();

app.get('/',function (req,res){
    console.log("There is GET request for the homepage!");
    res.send('Here is the GET Method!');
})

app.post('/',function (req,res){
    console.log("A POST request for the homepage is accessed.");
    res.send('Here is the POST Method');
})

app.get('/list_user', function (req, res) {
  console.log("Got a GET request for /list_user");
  res.send('This is Page Listing');
})

app.get('/ab*cd', function (req,res){
    console.log("Got a GET request for /ab*cd");
    res.send('Pattern Match Page');
})

var server = app.listen(4000,function (){
    var host = server.address().address
    var port = server.address().port
    console.log("Example app listening at htpp://%s:%s",host,port)
})

app.get('/profile', (req, res) => {
    res.send(`
        <h1>My Profile</h1>
        <p>Author: Napukaw, John Brent C.</p>
        <p>Course: BSIT_WebDev</p>
        <p>Year: 3rd Year</p>
        <p>Hobbies: Watching Movies, Gaming, Reading</p>
    `);
});