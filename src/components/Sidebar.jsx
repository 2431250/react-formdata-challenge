export default function Sidebar() {
  return (
    <aside
      style={{
        width: "200px",
        backgroundColor: "#f0f0f0",
        padding: "20px",
        height: "100vh",
      }}
    >
      <h3>Menu</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Home</li>
        <li>Register</li>
        <li>About</li>
      </ul>
    </aside>
  );
}
