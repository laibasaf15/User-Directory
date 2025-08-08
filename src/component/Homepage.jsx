import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <nav className="bg-white shadow-md w-full p-4">
        <div className="flex gap-6 text-lg font-medium text-blue-700 justify-center">
          <Link to="/" className="hover:text-blue-900 hover:underline">Home</Link>
          <Link to="/user" className="hover:text-blue-900 hover:underline">Existing User</Link>
          <Link to="/adduser" className="hover:text-blue-900 hover:underline">Add User</Link>
        </div>
      </nav>

      <div className="flex-grow flex flex-col items-center justify-center p-6 bg-grey-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to User Directory</h1>
          <h3 className="text-xl text-gray-600">Select your Interest</h3>
        </div>
      </div>
    </div>
  );
}
export default HomePage;
