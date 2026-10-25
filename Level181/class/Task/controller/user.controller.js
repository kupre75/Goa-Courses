export const getUser = (req, res) => {
  const mssg = {
    message: "first hello world is done from GET method!",
  };

  res.status(200).send(mssg);
};
export const postUser = (req, res) => {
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
};
export const putUser = (req, res) => {
  const FAKE_ID = 123;
  if (req.params.id == FAKE_ID) {
    const user = req.body;
    res.status(202).send(user);
  } else {
    res.status(500).send({ message: "Error of updaing user" });
  }
};
export const deleteUser = (req, res) => {
  const FAKE_ID = 123;
  if (req.params.id == FAKE_ID) {
    const user = req.body;
    res.status(204).send(user);
  } else {
    res.status(500).send({ message: "Error of deleting user" });
  }
};
