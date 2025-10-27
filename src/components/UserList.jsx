export default function UserList() {
  const users = [
    { name: "Tiurma Enjelina N Purba", age: 21 },
    { name: "Josepin D Bakkara", age: 22 },
    { name: "Iin Sihombing", age: 21 },
    { name: "Mora Helen Tambunan", age: 22 },
    { name: "Yesti Sidabutar", age: 21 },
    { name: "Lilis Ginting", age: 21 },
    { name: "Nisa Hatita br Barus", age: 22 },
  ];

  return (
    <div>
      {users.map((user, index) => (
        <div className="user-card" key={index}>
          <span className="user-name">{user.name}</span>
          <span className="user-age">Umur: {user.age} tahun</span>
        </div>
      ))}
    </div>
  );
}
