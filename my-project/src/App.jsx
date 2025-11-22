import Header from "./components/Header";
import { useState } from "react";
import UserCards from "./components/UserCards";

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);
  const [latestUser, setLatestUser] = useState(null);  // To hold the latest user for output display

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = { name, email, password };

    // Update the users array and set the latest user
    setUsers([...users, user]);
    setLatestUser(user);  // Set the latest user to show in the output section

    // Clear the form
    setName('');
    setEmail('');
    setPassword('');
  }

  return (
    <>
      <div className="bg-pink-300 p-5 text-center text-2xl font-bold text-white">
        <h1>Franklin</h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="bg-pink-200 p-5">
          <div className="flex justify-between mb-5">
            <div className="w-1/2 p-4 bg-white border-2 border-gray-300 rounded-lg">
              <h2 className="font-semibold text-xl mb-4">Input Details:</h2>

              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your Name"
                  className="p-3 text-xl bg-pink-100 border-2 border-gray-300 rounded-md w-full"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />

                <input
                  type="text"
                  name="email"
                  placeholder="Enter your Email"
                  className="p-3 text-xl bg-pink-200 border-2 border-gray-300 rounded-md w-full"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your Password"
                  className="p-3 text-xl bg-pink-300 border-2 border-gray-300 rounded-md w-full"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
                
                <div className="flex justify-center mt-4">
                  <button 
                    type="submit" 
                    className="bg-pink-500 text-white font-semibold py-2 px-6 rounded-md hover:bg-pink-600"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>

            <div className="w-1/2 p-4 bg-white border-2 border-gray-300 rounded-lg">
              <h2 className="font-semibold text-xl mb-4">Output:</h2>
              {latestUser && (
                <div>
                  <h3 className="mt-8 font-semibold text-xl">Name: {latestUser.name}</h3>
                  <h3 className="mt-8 font-semibold text-xl">Email: {latestUser.email}</h3>
                  <h3 className="mt-8 font-semibold text-xl">Password: {latestUser.password}</h3>
                </div>
              )}
            </div>
          </div>
        </div>
      </form>

      <UserCards users={users} />
    </>
  );
}

export default App;
