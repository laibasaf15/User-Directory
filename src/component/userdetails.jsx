import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function UserDetails() {
   const {userid} = useParams();
   const [user, setUser] = useState(null);
   const navigate = useNavigate();

    const handleback = () => {
        navigate("/user");
    }

    useEffect(() =>{
           fetch("https://jsonplaceholder.typicode.com/users")
           .then((response) => response.json())
           .then((data) => setUser(data.find((u) => u.id == userid)))
           .catch((error) => console.error("Error Fetching Users",error))
       },[userid]);
         if (!user) return null;
   
 return (
  <div className="max-w-xl mx-auto mt-12 p-6 bg-white shadow-md rounded-lg">
    <div className="flex items-center space-x-4 mb-4">
      <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold">
        {user.name[0]}
      </div>
      <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
    </div>
    <p className="text-gray-700"><strong>Email:</strong> {user.email}</p>
    <p className="text-gray-700"><strong>Phone:</strong> {user.phone}</p>
    <p className="text-gray-700">
      <strong>Address:</strong> {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}
    </p>
    <p className="text-gray-700"><strong>Company:</strong> {user.company.name}</p>
     <button type="text"
        onClick={()=>handleback()}
        className="text-blue-500 text-center hover:underline">
          Another User?
        </button>
        
  </div>
);

}
export default UserDetails;