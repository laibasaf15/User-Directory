import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./component/Homepage";
import User from "./component/user";
import UserDetails from "./component/userdetails";
import AddUser from "./component/adduser";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/user" element={<User/>} />
        <Route path="/userdetails/:userid" element={<UserDetails/>} />
        <Route path="/adduser" element={<AddUser/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;