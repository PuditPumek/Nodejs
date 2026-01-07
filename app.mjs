import express from 'express';

const app = express();
const port = 3000;
const profilesData = {
    "data":  {
        "name": "john",
        "age": 20
    }
}

app.get('/profiles', (req, res) => {
    res.json(profilesData);
});

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});


