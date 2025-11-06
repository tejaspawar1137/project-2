import { useFetch } from "./hooks/useFetch";
import Loading from "./components/Loading";
import User from "./components/User";

const Users = () => {
  // we can also use env to securely pass url to this custom hook
  const { users, loading, handleEdit, handleDelete } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) {
    return <Loading />;
  }
  return (
    <div
      style={{
        padding: "0",
        // background: "#e5e5e5",
        minHeight: "100vh",
        display: "flex",
        flexWrap: "wrap",
        // gap: "20px",
        textAlign: "center",
      }}
    >
      {users.map((user) => (
        <User
          key={user?.id}
          user={user}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default Users;
