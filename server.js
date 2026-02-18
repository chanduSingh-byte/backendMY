const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.json()); // JSON accept karega

// Temporary Data Store (Server restart pe clear hoga)
let users = [
    {
        Name:"Chandan-Singh",
        Email:"chandan@gmail.com",
        phoneNo:1234567890,
        Gender:"M",
        city:"Munger-Bihar BR08"

    },{

        Status:1,
        msg:"okkk "
    },
    [
        "asd",343,"dfjs"
    ]
];

/*
====================================
POST API - Add User
URL: http://localhost:3000/api/users
Method: POST
====================================
*/
app.post('/chandan', (req, res) => {

    const { name, email } = req.body;

    // Basic Validation
    if (!name || !email ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        message: "User added successfully",
        data: newUser
    });
});


/*
====================================
GET API - Get All Users
URL: http://localhost:3000/api/users
Method: GET
====================================
*/
app.get('/api/users', (req, res) => {
    res.json(users);
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});


