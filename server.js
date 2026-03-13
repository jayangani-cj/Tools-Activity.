// port config
const port = 3001;

// express config
const express = require('express');


const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static('public'));


app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
});

const name = "Jayangani";
console.log("Student name: " + name);

app.get('/', (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});


app.post('/greeting', (req, res) => {
    const username = req.body.name; 
    res.redirect(`/hello?name=${encodeURIComponent(username)}`);
});

app.get('/hello', (req, res) => {
    const username = req.query.name || "Guest";

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Greeting</title>
            <style>
                body{
                    height:100vh;
                    display:flex;
                    justify-content:center;
                    align-items:center;
                    font-family: Arial, sans-serif;
                }
                .container{
                    text-align:center;
                }
                h1{
                    margin-bottom: 20px;
                }
                a{
                    text-decoration:none;
                    color: blue;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Hello, ${username}!</h1>
                <a href="/">Go Back</a>
            </div>
        </body>
        </html>
    `);
});