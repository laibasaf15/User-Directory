import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const navi= useNavigate()
    
  const handlerecall=()=>{
     navi("/user")
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (name && email) {
      const newUser = { id: Date.now(), name, email };
      setUsers([...users, newUser]);
      setName("");
      setEmail("");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow-xl rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Add User</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
            placeholder="Enter Name"
            required
          />
        </div>
        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
            placeholder="Enter Email"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Add User
        </button>
        <button type="text"
        onClick={()=>handlerecall()}
        className="text-blue-500 text-center hover:underline">
          Already a User?
        </button>
        
      </form>

      {users.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Added Users</h3>
          <ul className="space-y-2">
            {users.map((user) => (
              <li key={user.id} className="border p-2 rounded bg-gray-100">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
} export default AddUser;

