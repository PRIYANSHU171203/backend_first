require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT

const data = {
  "name": "John",
  "age": 30,
  "city": "New York"
};

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/instagram',(req,res) => {
    res.send('instagram page')
})
app.get('/login',(req,res)=>{
    res.send('<h1>Login Page</h1><form><input type="text" placeholder="Username"/><br/><input type="password" placeholder="Password"/><br/><button type="submit">Login</button></form>')
})


app.get('/github', (req,res) => {
    res.json(data)
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  console.log(`Example app listening on port ${port}`)

})
