// users data from mongo db
export const getUser = async () => {
  const res = await fetch("http://localhost:4000/users");
  return await res.json();
};

// user data get element by Id:
export const getElementById = async (id) => {
  const res = await fetch(`http://localhost:4000/users/${id}`);
  return await res.json();
};
