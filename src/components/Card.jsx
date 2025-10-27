import React from "react";

function Card(props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px auto",
        width: "250px",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h3>Nama: {props.name}</h3>
      <p>Umur: {props.age} tahun</p>
    </div>
  );
}
export default Card;
