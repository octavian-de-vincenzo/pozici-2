import './App.css';
import React from "react";
import Photobooth from "./components/Photobooth"; // Asigură-te că numele fișierului este exact Photobooth.js
import "./styles/global.css";

const logoSrc = "/assets/logo/jiggleduo-logo.png";

function App() {
  return (
    <div className="App" style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      background: "#fff"
    }}>
      
      {/* Header cu logo */}
      <div style={{
        width: "100%",
        maxWidth: 1200,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "20px 32px"
      }}>
        <img src={logoSrc} alt="JiggleDuo Logo" style={{ width: 50 }} />
        <h1 style={{
          fontFamily: "CantikaCute",
          color: "#8c5b4a",
          margin: 0
        }}>
          JiggleDuo Photobooth
        </h1>
      </div>

      {/* Conținut principal */}
      <div style={{
        flex: 1,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: "40px"
      }}>
        <Photobooth />
      </div>

      {/* Footer */}
      <footer style={{
        width: "100%",
        textAlign: "center",
        padding: "12px 0",
        fontFamily: "CantikaCute",
        color: "#8c5b4a",
        borderTop: "1px solid #eee"
      }}>
        © 2026 JiggleDuo. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
