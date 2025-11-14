import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import RegistrationForm from "./components/RegistrationForm";

export default function App() {
  return (
    <div style={{ display: "flex", flexDirection: "row" }}>
      
      {/* Sidebar */}
      <Sidebar />

      <div style={{ width: "100%" }}>
        {/* Header */}
        <Header img={{ src: "/vite.svg", alt: "Header Image" }} />

        {/* Registration Form */}
        <RegistrationForm />
      </div>

    </div>
  );
}
