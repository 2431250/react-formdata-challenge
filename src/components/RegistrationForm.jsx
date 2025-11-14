export default function RegistrationForm() {

  function handleSubmit(e) {
    e.preventDefault(); // stop page refresh

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");

    alert(`Submitted: ${name} — ${email}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: "20px",
        maxWidth: "400px",
        margin: "auto",
        backgroundColor: "#fafafa",
        borderRadius: "10px",
      }}
    >
      <h2>Registration Form</h2>

      <label>Name</label>
      <input
        type="text"
        name="name"
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <label>Email</label>
      <input
        type="email"
        name="email"
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <button type="submit">Submit</button>
    </form>
  );
}
