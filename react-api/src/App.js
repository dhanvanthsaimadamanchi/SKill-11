import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import LocalUsers from "./components/LocalUsers";
import UsersAPI from "./components/UsersAPI";
import FakePosts from "./components/FakePosts";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/local" element={<LocalUsers />} />
        <Route path="/users" element={<UsersAPI />} />
        <Route path="/posts" element={<FakePosts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;