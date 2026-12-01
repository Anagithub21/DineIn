import React from "react";
import ReactDOM from "react-dom/client";
import AppLayout from "./src/AppLayout";

const rootElement = document.getElementById("root");
if(!rootElement) {
    throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
        <AppLayout />
    </React.StrictMode>
);