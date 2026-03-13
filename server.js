const port = 3001;
const express = require('express');
const app = express();

const name = "Adithya";
const age = 18;
const batch = 24.1;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static('public'));

app.post("/submit", (req, res) => {
    const username = req.body.username;
    res.redirect(`/greet?username=${encodeURIComponent(username)}`);
});

app.get("/greet", (req, res) => {
    const username = req.query.username;
    res.send(`
        <html>
            <head>
                <title>Greeting</title>
            </head>
            <body>
                <h1>Hello, ${username}!</h1>
                <a href="/">Go back</a>
            </body>
        </html>
    `);
});

// app.get('/api', (req, res) => {
//     res.json({
//         name: name,
//         age: age,
//         batch: batch
//     })
// })

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});