import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetails from "./pages/PostDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/item/:id" element={<PostDetails />} />
        <Route
          path="*"
          element={<main className="not-found">404 - Page Not Found</main>}
        />
      </Routes>
    </>
  );
}

export default App;
