import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
  

function User() {
    const [users,setusers]=useState([]);
    const [loading,setLoading]=useState(true);
    const navigate=useNavigate()

    useEffect(() =>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((data) => {setusers(data);setLoading(false)})
        .catch((error) => {console.error("Error Fetching Users",error); setLoading(false) });
    },[]);

    const handleuserdetails= (userId)=> {
        navigate(`/Userdetails/${userId}`)

    }
    
  return (
      <div  className="min-h-screen bg-gray-50 p-6 w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          User Details
        </h1>
        
        <div className="space-y-6">
          {loading?(
          <div className="flex items-center justify-center mt-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
             </div>
          ):

        users.length > 0 ? (
          <ul>
            {users.map((user) => (
              <li key={user.id} className="bg-white rounded-xl shadow-md p-6 max-w-md mx-auto m-6">
                <span className= "text-xl font-semibold text-gray-800"> 
                     {user.name}</span>
                <span  className="flex items-center text-gray-700 text-sm mb-2">📧 {user.email}</span>
                <span  className="flex items-start text-gray-700 text-sm">📍 {user.address.city}</span>
                
                <button
                   onClick={() => handleuserdetails(user.id)}
                     className="text-blue-500 hover:underline font-medium"
                > Show More ➡
                </button>
              </li>
            ))}
          </ul>
         
        ) : (
          <p ssName="text-red-500 text-center">No Users found</p>
        
        )}
        </div>
      </div>
    );
}

export default User;


