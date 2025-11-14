export default function Header({ img }) {
  const src = img?.src || "/default.jpg";
  const alt = img?.alt || "Header";

  return (
    <header style={{ textAlign: "center", width: "100%", marginBottom: "20px" }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "contain",
          objectPosition: "center",
        }}
      />
    </header>
  );
}
