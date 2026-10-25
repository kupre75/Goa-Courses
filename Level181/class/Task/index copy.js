import express from "express";
import mainRouter from "./router/route.js";

const port = 3000;

const app = express();

app.use(express.json());

// GET | POST | PUT (UPDATE) | DELETE

// GET
app.get("/api", (req, res) => {
  const mssg = {
    message: "first hello world is done from GET method!",
  };

  res.status(200).send(mssg);
});

app.post("/api", (req, res) => {
  /*
  ================
  VARIANT 1
  =================
  const { name, age } = req.body;
  const user = {
    name: name,
    age: age,
  };
  console.log(user);
  */
  // ================
  // VARIANT 2
  // ================
  console.log(req);
  const user = req.body;
  res.status(201).send(user);
});

app.put("/api/*id", (req, res) => {
  const FAKE_ID = 123;
  if (req.params.id == FAKE_ID) {
    const user = req.body;
    res.status(202).send(user);
  } else {
    res.status(500).send({ message: "Error of updaing user" });
  }
});

app.delete("/api/*id", (req, res) => {
  const FAKE_ID = 123;
  if (req.params.id == FAKE_ID) {
    const user = req.body;
    res.status(204).send(user);
  } else {
    res.status(500).send({ message: "Error of deleting user" });
  }
});

app.listen(port, () => {
  console.log(`server is started at port:${port}`);
});

// console.log(`server is started at port:${port}`);
