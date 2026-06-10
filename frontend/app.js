const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {

  res.send(`
    <h2>User Form</h2>

    <form method="POST" action="/submit">

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        required
      >

      <br><br>

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        required
      >

      <br><br>

      <button type="submit">
        Submit
      </button>

    </form>
  `);

});

app.post("/submit", async (req, res) => {

  try {

    const response = await axios.post(
      "http://backend:5000/submit",
      req.body
    );

    res.send(`
      <h2>Response from Flask</h2>

      <pre>
${JSON.stringify(response.data, null, 2)}
      </pre>

      <a href="/">Go Back</a>
    `);

  } catch (error) {

    console.error(error.message);

    res.send("Error connecting backend");

  }

});

app.listen(3000, () => {

  console.log("Frontend running on port 3000");

});