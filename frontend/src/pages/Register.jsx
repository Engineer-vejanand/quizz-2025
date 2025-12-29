import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    confirmPassword: "" 
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    // --- Frontend Validation ---
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        }),
      });
      
      const data = await res.json();

      if (res.ok) {
        // Redirect to login on success
        navigate("/login");
      } else {
        setErrorMsg(data.message || "Registration failed. Try again.");
      }
    } catch (err) {
      setErrorMsg("Server error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800">Create Account</h2>
          <p className="text-slate-500 mt-2 font-medium">Join us and start your quiz journey</p>
        </div>

        {/* --- ERROR MESSAGE BOX --- */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-center">
            <span className="text-red-700 text-sm font-bold flex items-center gap-2">
              <span className="text-lg">⚠️</span> {errorMsg}
            </span>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-50 transition-all"
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-50 transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-50 transition-all"
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Confirm</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-50 transition-all"
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
                required 
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 text-white py-3.5 mt-4 rounded-xl font-bold hover:bg-indigo-700 transition-all active:scale-[0.98] disabled:opacity-70 shadow-lg shadow-indigo-100 flex justify-center items-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating Account...
              </>
            ) : (
              "Register Now"
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 text-sm font-medium">
          Already have an account?{" "}
          <button 
            onClick={() => navigate("/login")} 
            className="text-indigo-600 hover:text-indigo-800 font-bold transition-colors"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;