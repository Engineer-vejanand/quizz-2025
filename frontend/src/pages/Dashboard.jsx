import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch("/api/users/dashboard", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          },
        });

        const result = await res.json();
        if (res.ok) {
          // Sort history by date (latest first)
          result.quizHistory = result.quizHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
          setData(result);
        } else {
          localStorage.removeItem("token");
          navigate("/login");
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* --- TOP HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Welcome back, <span className="text-indigo-600">{data.name}</span>!
            </h1>
            <p className="text-slate-500 font-medium">{data.email}</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => navigate("/")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95"
            >
              Start New Quiz
            </button>
            <button 
              onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
              className="bg-white border border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 px-4 py-2.5 rounded-xl font-semibold transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* --- STATS CARDS --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="h-14 w-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-2xl">🏆</div>
            <div>
              <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">High Score</p>
              <p className="text-3xl font-black text-slate-800">{data.highestScore} <span className="text-lg font-normal text-slate-400">Pts</span></p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="h-14 w-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl">📝</div>
            <div>
              <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Total Quizzes</p>
              <p className="text-3xl font-black text-slate-800">{data.quizHistory.length}</p>
            </div>
          </div>

          <div className="bg-indigo-600 p-6 rounded-3xl shadow-xl shadow-indigo-200 flex items-center gap-5 text-white sm:col-span-2 lg:col-span-1">
             <div className="h-14 w-14 bg-indigo-500 rounded-2xl flex items-center justify-center text-2xl">🔥</div>
             <div>
               <p className="opacity-80 text-sm font-bold uppercase tracking-wider">Level Status</p>
               <p className="text-2xl font-bold">Quiz Master</p>
             </div>
          </div>
        </div>

        {/* --- RECENT HISTORY --- */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-xl font-bold text-slate-800">Recent Activity</h3>
            <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase">Last 10 Attempts</span>
          </div>

          <div className="divide-y divide-slate-50 max-h-[500px] overflow-y-auto custom-scrollbar">
            {data.quizHistory.length > 0 ? (
              data.quizHistory.map((quiz, i) => (
                <div key={i} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 rounded-xl flex items-center justify-center transition-colors">
                        {i + 1}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{quiz.category}</p>
                      <p className="text-sm text-slate-400 font-medium">
                        {new Date(quiz.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-slate-800">{quiz.score} <span className="text-xs font-bold text-slate-400">Pts</span></p>
                    <p className="text-[10px] font-bold text-green-500 uppercase tracking-tighter">Completed</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-20 text-center">
                <p className="text-5xl mb-4">🏜️</p>
                <p className="text-slate-400 font-medium">No quiz data found yet. Time to start your first challenge!</p>
              </div>
            )}
          </div>
        </div>

      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;