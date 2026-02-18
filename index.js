const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

// Data store (temporary - server restart pe clear ho jayega)
let submittedData = [];

// GET - Form + Data Display
app.get('/', (req, res) => {

    let dataHtml = submittedData.map((item, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>${item.email}</td>
        </tr>
    `).join('');

    res.send(`
        <html>
        <head>
            <title>Simple Form</title>
            <style>
                body {
                    font-family: Arial;
                    background: #f4f4f4;
                    padding: 40px;
                }
                .box {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    width: 400px;
                    margin-bottom: 30px;
                }
                input {
                    width: 100%;
                    padding: 8px;
                    margin: 10px 0;
                }
                button {
                    padding: 8px;
                    width: 100%;
                    background: blue;
                    color: white;
                    border: none;
                    cursor: pointer;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                }
                th, td {
                    border: 1px solid #ddd;
                    padding: 8px;
                    text-align: center;
                }
                th {
                    background: #f2f2f2;
                }
            </style>
        </head>
        <body>

            <div class="box">
                <h2>Contact Form</h2>
                <form method="POST" action="/">
                    <input type="text" name="name" placeholder="Enter Name" required />
                    <input type="email" name="email" placeholder="Enter Email" required />
                    <button type="submit">Submit</button>
                </form>
            </div>

            <h2>Submitted Data</h2>
            <table>
                <tr>
                    <th>Sr No.</th>
                    <th>Name</th>
                    <th>Email</th>
                </tr>
                ${dataHtml}
            </table>

        </body>
        </html>
    `);
});

// POST - Save Data and Redirect to /
app.post('/', (req, res) => {
    const { name, email } = req.body;

    submittedData.push({ name, email });
    console.log(req)

    res.redirect('/');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});



