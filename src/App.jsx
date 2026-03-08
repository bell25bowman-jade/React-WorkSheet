import "./App.css";
import UserCard from "./UserCard";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <UserCard
        name="John Doe"
        email="john.doe@example.com"
        phone="123-456-7890"
      />
    </div>
  );
}
export default App;
