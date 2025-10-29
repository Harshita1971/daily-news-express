import React from "react";

const LoginPopup = ({ onClose, onSwitch }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl w-96">
        <h2 className="text-2xl font-bold mb-4 text-center dark:text-white">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-3 border rounded-lg dark:bg-gray-800 dark:text-white"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-3 border rounded-lg dark:bg-gray-800 dark:text-white"
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg">
          Login
        </button>

        <div className="flex justify-between mt-3 text-sm">
          <button className="text-blue-600 hover:underline">Forgot Password?</button>
          <button onClick={onSwitch} className="text-blue-600 hover:underline">
            Create Account
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full text-gray-600 hover:text-red-500 font-semibold"
        >
          Close ✖
        </button>
      </div>
    </div>
  );
};

export default LoginPopup;
