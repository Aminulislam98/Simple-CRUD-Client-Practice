// users data from mongo db
export const getUser = async () => {
  const res = await fetch("http://localhost:4000/users");
  return await res.json();
};
