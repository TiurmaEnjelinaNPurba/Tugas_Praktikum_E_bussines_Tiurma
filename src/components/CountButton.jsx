import React, { useState } from "react";
import "../App.css"; // pastikan ini ditulis agar CSS-nya terbaca

export default function CountButton() {
  const [count, setCount] = useState(0);

  return (
    <div className="count-container">
      <p className="count-text">Kamu sudah menekan tombol sebanyak:</p>
      <h2 className="count-value">{count}</h2>
      <button className="count-button" onClick={() => setCount(count + 1)}>
        Tambah Count
      </button>
    </div>
  );
}
