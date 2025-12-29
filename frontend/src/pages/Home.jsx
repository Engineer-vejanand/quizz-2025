import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  // Check if user is logged in (to show dashboard vs login button)
  const isLoggedIn = !!localStorage.getItem("token");

  const categories = [
    { id: 9, name: "General Knowledge", icon: "🧠", color: "text-purple-600", bg: "bg-purple-50" },
    { id: 10, name: "Books & Literature", icon: "📚", color: "text-indigo-600", bg: "bg-indigo-50" },
    { id: 11, name: "Film & Cinema", icon: "🎬", color: "text-pink-600", bg: "bg-pink-50" },
    { id: 12, name: "Music & Albums", icon: "🎵", color: "text-cyan-600", bg: "bg-cyan-50" },
    { id: 17, name: "Science & Nature", icon: "🔬", color: "text-green-600", bg: "bg-green-50" },
    { id: 21, name: "Sports & Games", icon: "🏅", color: "text-red-600", bg: "bg-red-50" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      {/* --- NAVIGATION BAR --- */}
      <div className="max-w-5xl mx-auto flex justify-between items-center mb-12 bg-white p-4 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-black text-indigo-600 tracking-tighter">QUIZLY</h2>
        <div className="space-x-4">
          {isLoggedIn ? (
            <>
              <button 
                onClick={() => navigate("/dashboard")}
                className="px-5 py-2 bg-indigo-100 text-indigo-700 font-bold rounded-xl hover:bg-indigo-200 transition"
              >
                My Dashboard 📊
              </button>
              <button 
                onClick={handleLogout}
                className="px-5 py-2 text-gray-500 font-medium hover:text-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <button 
              onClick={() => navigate("/login")}
              className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition"
            >
              Login
            </button>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold mb-4 text-gray-800 tracking-tight">
            Ready to Test Your Knowledge?
            </h1>
            <p className="text-xl text-gray-500 font-light">
                Select a category to begin your quiz adventure.
            </p>
        </div>
        
        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/quiz/${cat.id}`)}
              className={`
                  ${cat.bg} 
                  shadow-lg 
                  hover:shadow-2xl 
                  cursor-pointer 
                  p-8 
                  rounded-3xl 
                  text-center 
                  transition-all 
                  duration-300 
                  transform 
                  hover:scale-[1.03] 
                  border-b-4 
                  border-opacity-50 
                  border-indigo-400
                  group
              `}
            >
                <div className="flex flex-col items-center">
                    <div className={`p-4 mb-4 rounded-full ${cat.color} ${cat.bg.replace('50', '200')} group-hover:bg-white transition-colors duration-300`}>
                        <span className="text-4xl">{cat.icon}</span>
                    </div>

                    <h2 className={`text-2xl font-bold ${cat.color} mb-1`}>
                        {cat.name}
                    </h2>
                    
                    <p className="text-sm text-gray-500 mt-2 group-hover:text-gray-700 transition">
                        Start Quiz &rarr;
                    </p>
                </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center text-gray-400 text-sm">
            Powered by OpenTDB API | Challenge your mind.
        </div>
      </div>
    </div>
  );
};

export default Home;