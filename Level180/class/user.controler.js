export const getUser = (req, res) => {
  const hcck = {
    name: "AdMiN",
    password: "sF,Om"
  };

  res.status(200).send(hcck);
};

export const postUser = (req, res) => {
  const { name, age } = req.body;

  const user = {
    name,
    age
  };

  console.log(user);

  res.status(201).send(user);
};

export const putUser = (req, res) => {
  const { id } = req.params;

  const ID = "123";

  if (id === ID) {
    const updatedUser = req.body;

    console.log("Updated User:", updatedUser);

    res.status(202).send(updatedUser);
  } else {
    res.status(404).send({
      message: "User not found"
    });
  }
};

export const deleteUser = (req, res) => {
  const { id } = req.params;

  const ID = "123";

  if (id === ID) {
    console.log(`User with ID ${id} deleted`);

    res.status(202).send({
      message: "User deleted successfully"
    });
  } else {
    res.status(404).send({
      message: "User not found"
    });
  }
};