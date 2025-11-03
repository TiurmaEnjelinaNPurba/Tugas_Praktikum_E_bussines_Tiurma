// Import React hooks dari React
import { useState, useEffect } from "react";

// Import file CSS agar tampilan lebih menarik
import "./App.css";

function App() {
  // State untuk menyimpan data pelanggan dari API
  const [pelanggan, setPelanggan] = useState([]);
  // State untuk menandai apakah data sedang dimuat
  const [loading, setLoading] = useState(true);

  // useEffect akan dijalankan sekali saat komponen pertama kali dimuat
  useEffect(() => {
    // Mengambil data pelanggan dari API
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json()) // ubah hasil ke format JSON
      .then((data) => {
        setPelanggan(data); // simpan data ke state pelanggan
        setLoading(false); // matikan indikator loading
      })
      .catch((error) => {
        console.error("Gagal mengambil data pelanggan:", error);
        setLoading(false);
      });
  }, []); // [] artinya efek ini hanya dijalankan sekali

  return (
    <div style={{ padding: "20px", textAlign: "center", fontFamily: "Poppins" }}>
      {/* Judul halaman */}
      <h1>🍽️ Daftar Pelanggan Restoran</h1>
      <h3>Tugas 4 ReactJS - Tiurma Enjelina Purba</h3>
      <p>Menampilkan data pelanggan restoran menggunakan API dan useEffect</p>

      {/* Jika data masih dimuat, tampilkan loading */}
      {loading ? (
        <p>⏳ Sedang mengambil data pelanggan...</p>
      ) : (
        // Jika data sudah dimuat, tampilkan dalam bentuk tabel
        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            margin: "20px auto",
            width: "80%",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <thead style={{ backgroundColor: "#ffcf99" }}>
            <tr>
              <th>No</th>
              <th>Nama Pelanggan</th>
              <th>Email</th>
              <th>Kota</th>
            </tr>
          </thead>
          <tbody>
            {pelanggan.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.address.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Catatan di bawah */}
      <p style={{ marginTop: "20px", color: "#555" }}>
        ✨ Dibuat dengan penuh stres & ReactJS 😭
      </p>
    </div>
  );
}

export default App;
