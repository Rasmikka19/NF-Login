const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// mock credentials
const EMAIL = "test@gmail.com";
const PASSWORD = "789456";

app.post("/login", (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  if (email === "" || password === "") {
    res.json({ success: false, message: "Please fill all fields" });
  } 
  else if (email === EMAIL && password === PASSWORD) {
    res.json({ success: true });
  } 
  else {
    res.json({ success: false, message: "Incorrect email or password" });
  }
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
