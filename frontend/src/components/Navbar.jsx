import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    // Safely parse user data. Simulate initials for a classy profile look.
    const user = JSON.parse(localStorage.getItem("user"));
    const userName = user?.name || 'User';
    const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);


    const handleLogout = () => {
        localStorage.removeItem("user");
        // Also remove the token (good practice)
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        // Enhanced background and shadow for a 'floating' feel
        <nav className="bg-white shadow-xl sticky top-0 z-20 border-b border-gray-100">
            <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
                
                {/* Logo Section */}
                <Link to="/" className="flex items-center text-2xl font-extrabold text-indigo-700 tracking-tight">
                    <span className="text-3xl font-extrabold text-purple-600 mr-1">Q</span>uizz
                    <span className="text-indigo-800">Wizzy</span>
                </Link>

                {/* Navigation Links and Buttons */}
                <div className="flex items-center space-x-3 sm:space-x-6 text-sm sm:text-base">
                    
                    {/* Home Link */}
                    <Link 
                        to="/" 
                        className="text-gray-600 font-medium transition duration-200 hover:text-purple-600 hover:scale-105 hidden sm:block"
                    >
                        Home
                    </Link>

                    {user ? (
                        /* LOGGED IN USER VIEW */
                        <>
                            {/* Dashboard Link with Icon (can use Lucide/Font Awesome if available) */}
                            <Link 
                                to="/dashboard" 
                                className="flex items-center text-gray-600 font-medium transition duration-200 hover:text-purple-600 hover:scale-105"
                                title="Go to Dashboard"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/><rect width="7" height="9" x="14" y="3" rx="1"/><rect width="7" height="5" x="14" y="16" rx="1"/></svg>
                                <span className="hidden sm:inline">Dashboard</span>
                            </Link>

                            {/* User Profile Placeholder (Classy Detail) */}
                            <div className="flex items-center ml-2 space-x-2">
                                <div className="h-8 w-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xs shadow-md border-2 border-white ring-2 ring-indigo-400">
                                    {userInitials}
                                </div>
                            </div>
                            
                            {/* Logout Button (Distinctive style) */}
                            <button
                                onClick={handleLogout}
                                className="px-3 py-1 sm:px-4 sm:py-2 bg-red-500 text-white font-semibold rounded-full shadow-lg transition duration-200 hover:bg-red-600 hover:shadow-xl text-xs sm:text-sm"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        /* GUEST USER VIEW */
                        <>
                            {/* Login Link */}
                            <Link 
                                to="/login" 
                                className="text-gray-600 font-medium transition duration-200 hover:text-indigo-600"
                            >
                                Login
                            </Link>

                            {/* Sign Up Button (Primary Action) */}
                            <Link
                                to="/register"
                                className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-full shadow-lg transition duration-200 hover:bg-purple-700 hover:shadow-xl transform hover:scale-[1.03] text-sm"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
