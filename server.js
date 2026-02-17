const express = require('express');
const app = express();

//middleware parsing body 
app.use(express.json());

const data = [
  { id: 1, name: 'Sarra', age: 30 },
  { id: 2, name: 'Mohamed', age: 25 },
  { id: 3, name: 'Yasmine', age: 35 },
  { id: 4, name: 'Yassine', age: 40 }
];
app.post('/addUser', (req, res) => {
    const { name, age } = req.body;
    data.push({ id: data.length ++, name, age });

    res.send({message:"user added successfully", count:data.length})
  });

app.get('/user/:id', (req, res) => {   
    const id = parseInt(req.params.id);
    const user = data.find(element => element.id === id);
    if (!user) {
        return res.status(404).send("user not found");
    }
    return res.status(200).json(user);
})

app.get('/addUser', (req, res) => {
  res.json(data);
})

app.get('/', (req, res) => {
  res.send('<h1>Hello to my app express!</h1>');
})

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server is running ...");
})
