import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [data, setData] = useState();
  const Navigate = useNavigate();

  useEffect(() => {
    fetch("/data/data.json")
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => console.log(error));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target?.email?.value;
    const password = e.target?.password?.value;
    if (email === data?.email && password === data?.password) {
      alert("Login successful");
      Navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen ">
      <form
        onSubmit={handleSubmit}
        className=" flex flex-col gap-4 p-8 space-y-4 w-full max-w-md bg-white shadow-lg rounded-lg "
      >
        <h2 className="text-2xl font-light text-center mb-4">Giriş Yap</h2>
        <div className="flex flex-col">
          <label htmlFor="email">Email</label>
          <input
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="email"
            id="email"
            name="email"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Password</label>
          <input
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="password"
            id="password"
            name="password"
            required
          />
        </div>

        <button
          className="bg-purple-700 hover:bg-purple-500 text-white font-semibold hover:cursor-grab py-2 rounded-md"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
