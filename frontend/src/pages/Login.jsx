import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(""); // Clear previous errors

    try {
      const res = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        // Handle wrong credentials or other backend errors
        setErrorMsg(data.message || "Invalid email or password. Please try again.");
      }
    } catch (err) {
      setErrorMsg("Network error. Please check if the server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800">Welcome Back</h2>
          <p className="text-slate-500 mt-2 font-medium">Please enter your details to log in</p>
        </div>

        {/* --- ERROR MESSAGE BOX --- */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-center">
            <span className="text-red-700 text-sm font-bold flex items-center gap-2">
              <span className="text-lg">⚠️</span> {errorMsg}
            </span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              className={`w-full p-3 border rounded-xl outline-none transition-all ${
                errorMsg ? 'border-red-200 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:ring-4 focus:ring-indigo-50'
              }`}
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className={`w-full p-3 border rounded-xl outline-none transition-all ${
                errorMsg ? 'border-red-200 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:ring-4 focus:ring-indigo-50'
              }`}
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold hover:bg-indigo-700 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-indigo-100 flex justify-center items-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Verifying...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 text-sm font-medium">
          Don't have an account?{" "}
          <button 
            onClick={() => navigate("/register")} 
            className="text-indigo-600 hover:text-indigo-800 font-bold transition-colors"
          >
            Create an account
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;