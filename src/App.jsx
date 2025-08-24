// src/App.jsx

//Libraries
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
//Scripts
import ThemeRoutes from "./routes/ThemeRoutes";

function App() {
  return (
    <BrowserRouter>
      <ThemeRoutes />
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        width={350}
      />
    </BrowserRouter>
  );
}

export default App;
