import "./App.css";
import UserList from "./components/UserList";
import CountButton from "./components/CountButton"; // tambahkan ini

export default function App() {
  return (
    <div className="container" style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Daftar Pengguna</h1>
      <UserList />

      <hr style={{ margin: "40px 0" }} />

      <h2>Count Button</h2>
      <CountButton /> {/* panggil komponen tugas useState */}
    </div>
  );
}
