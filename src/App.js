// Import library React dan 2 hook penting: useState & useEffect
import React, { useState, useEffect } from "react";
import "./App.css"; // Import file CSS untuk mempercantik tampilan

// Komponen utama aplikasi
function App() {
  // State untuk menyimpan waktu saat ini
  const [time, setTime] = useState(new Date());

  // State untuk menyimpan tanggal (format: 03 November 2025)
  const [date, setDate] = useState(
    time.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  );

  /*
    useEffect digunakan untuk menjalankan efek samping:
    Di sini efeknya adalah membuat interval setiap 1 detik untuk memperbarui waktu dan tanggal.
    - [] artinya effect hanya dijalankan sekali saat komponen pertama kali dimuat (mount).
    - return () => clearInterval(timer) digunakan untuk membersihkan interval
      agar tidak menumpuk ketika komponen dihapus (unmount).
  */
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date(); // Ambil waktu sekarang
      setTime(now); // Update state time
      // Format tanggal: contoh "03 November 2025"
      setDate(
        now.toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      );
    }, 1000);

    // Bersihkan interval ketika komponen dihapus
    return () => clearInterval(timer);
  }, []);

  // Bagian yang ditampilkan di layar (UI)
  return (
    <div className="App">
      {/* Bagian Header: berisi identitas tugas */}
      <header className="header">
        <h1>Tugas 3: React useEffect Hook</h1>
        <h2>Nama: Tiurma Enjelina Purba</h2>
        <p>Mata Kuliah: E-Business</p>
      </header>

      {/* Kartu berisi jam digital dan tanggal */}
      <div className="clock-card">
        <h3>Jam Digital</h3>

        {/* Menampilkan jam real-time dari state time */}
        <p className="time">{time.toLocaleTimeString()}</p>

        {/* Menampilkan tanggal format: 03 November 2025 */}
        <p className="date">{date}</p>
      </div>

      {/* Bagian footer sebagai keterangan tambahan */}
      <footer>
        <small>💻|| “ Dibuat dengan air mata dan STRES tak berujung 😭 ”</small>
      </footer>
    </div>
  );
}

// Wajib diekspor agar bisa dijalankan oleh React
export default App;
