import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// 1. 🟢 Import the OAuth Provider
import { GoogleOAuthProvider } from "@react-oauth/google";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* 2. 🟢 Wrap your App component and pass your Client ID from your frontend .env file */}
    <GoogleOAuthProvider clientId="1074715253127-jg2rubkd60euqi9g59fpmi1hj6qq92f6.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>,
);
