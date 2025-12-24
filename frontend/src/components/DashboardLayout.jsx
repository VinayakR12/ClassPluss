// import React, { useState } from "react";
// import { Outlet, useNavigate, useLocation, NavLink } from "react-router-dom";
// import { User, LogOut } from "lucide-react";
// import LogoutModal from "./LogoutModal.jsx";
// import ProfileImageOrInitials from "./ProfileImageOrInitials.jsx";

// function DashboardLayout() {
//   const [showLogoutModal, setShowLogoutModal] = useState(false);
//   const [showProfileDropdown, setShowProfileDropdown] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const hideTimeoutRef = React.useRef(null);

//   // Close dropdown when clicking outside
//   React.useEffect(() => {
//     const handleClickOutside = () => {
//       setShowProfileDropdown(false);
//     };

//     if (showProfileDropdown) {
//       document.addEventListener('click', handleClickOutside);
//       return () => document.removeEventListener('click', handleClickOutside);
//     }
//   }, [showProfileDropdown]);

//   // Handle mouse enter with immediate show
//   const handleMouseEnter = () => {
//     if (hideTimeoutRef.current) {
//       clearTimeout(hideTimeoutRef.current);
//       hideTimeoutRef.current = null;
//     }
//     setShowProfileDropdown(true);
//   };

//   // Handle mouse leave with delay
//   const handleMouseLeave = () => {
//     hideTimeoutRef.current = setTimeout(() => {
//       setShowProfileDropdown(false);
//     }, 150); // 150ms delay before hiding
//   };

//   // Cleanup timeout on unmount
//   React.useEffect(() => {
//     return () => {
//       if (hideTimeoutRef.current) {
//         clearTimeout(hideTimeoutRef.current);
//       }
//     };
//   }, []);

//   // Get user data from localStorage
//   const user = JSON.parse(localStorage.getItem("user")) || {
//     name: "Teacher",
//     role: "TEACHER",
//     email: "teacher@example.com",
//   };

//   const handleLogout = () => {
//     setShowLogoutModal(true);
//   };

//   const confirmLogout = () => {
//     // Clear user data and token
//     localStorage.removeItem("accessToken");
//     localStorage.removeItem("user");
//     // Close the modal
//     setShowLogoutModal(false);
//     // Redirect to login page
//     navigate("/login");
//   };

//   return (
//     <div className="bg-white dark:bg-gray-900 min-h-screen">
//       {/* Header Section */}
//       <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
//         <div className="max-w-screen-xl mx-auto px-4 py-8">
//           <div className="flex flex-col md:flex-row md:items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold mb-2">Teacher Dashboard</h1>
//               <p className="text-blue-100">Welcome back, {user.name}</p>
//             </div>
//             <div className="mt-4 md:mt-0 flex items-center space-x-4">
//               {/* Profile Dropdown */}
//               <div 
//                 className="relative"
//                 onMouseEnter={handleMouseEnter}
//                 onMouseLeave={handleMouseLeave}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setShowProfileDropdown(!showProfileDropdown);
//                 }}
//               >
//                 <div
//                   className="p-1 rounded-full hover:bg-white/10 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-white/20"
//                   title="Profile Options"
//                 >
//                   <ProfileImageOrInitials
//                     src={user.profilePicture}
//                     alt={user.name}
//                     name={user?.name}
//                     className="w-8 h-8 sm:w-14 sm:h-14 rounded-full border-2 border-white/20 group-hover:border-white/40 transition-colors cursor-pointer"
//                     avatarColorClass="bg-blue-500"
//                     textSizeClass="text-lg"
//                   />
//                 </div>
                

//                 {/* Dropdown Menu */}
//                 {showProfileDropdown && (
//                   <>
//                     {/* Invisible bridge to prevent gap issues */}
//                     <div className="absolute right-0 top-full h-1 w-full"></div>
//                     <div className="absolute right-0 mt-1 w-40 sm:w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
//                     <button
//                       onClick={() => navigate("/teacher/profile")}
//                       className="w-full flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
//                     >
//                       <User className="w-4 h-4 mr-3" />
//                       View Profile
//                     </button>
//                       <button
//                         onClick={handleLogout}
//                         className="w-full flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
//                       >
//                         <LogOut className="w-4 h-4 mr-3" />
//                         Logout
//                       </button>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Section */}
//       <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
//         <div className="max-w-screen-xl mx-auto px-4">
//           <div className="flex items-center space-x-4">
//             <NavLink
//               to="/dashboard/rooms"
//               className={({ isActive }) =>
//                 `py-4 px-2 text-sm font-medium border-b-2 ${
//                   isActive
//                     ? "text-blue-600 dark:text-blue-500 border-blue-600 dark:border-blue-500"
//                     : "text-gray-500 dark:text-gray-400 border-transparent hover:text-blue-600 dark:hover:text-blue-500"
//                 }`
//               }
//             >
//               My Rooms
//             </NavLink>
//             <NavLink
//               to="/dashboard/sessions"
//               className={({ isActive }) =>
//                 `py-4 px-2 text-sm font-medium border-b-2 ${
//                   isActive
//                     ? "text-blue-600 dark:text-blue-500 border-blue-600 dark:border-blue-500"
//                     : "text-gray-500 dark:text-gray-400 border-transparent hover:text-blue-600 dark:hover:text-blue-500"
//                 }`
//               }
//             >
//               All Sessions
//             </NavLink>
//           </div>
//         </div>
//       </div>

//       {/* Content Section */}
//       <div className="max-w-screen-xl mx-auto px-4 py-8">
//         <Outlet />
//       </div>

//       {/* Logout Confirmation Modal */}
//       <LogoutModal
//         isOpen={showLogoutModal}
//         onClose={() => setShowLogoutModal(false)}
//         onConfirm={confirmLogout}
//       />
//     </div>
//   );
// }

// export default DashboardLayout;




import React, { useState } from "react";
import { Outlet, useNavigate, useLocation, NavLink } from "react-router-dom";
import { User, LogOut, Settings, Bell, Menu, X } from "lucide-react";
import LogoutModal from "./LogoutModal.jsx";
import ProfileImageOrInitials from "./ProfileImageOrInitials.jsx";

function DashboardLayout() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const hideTimeoutRef = React.useRef(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.profile-dropdown-trigger') && !event.target.closest('.profile-dropdown-menu')) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showProfileDropdown]);

  // Handle mouse enter with immediate show
  const handleMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    setShowProfileDropdown(true);
  };

  // Handle mouse leave with delay
  const handleMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setShowProfileDropdown(false);
    }, 150);
  };

  // Cleanup timeout on unmount
  React.useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  // Get user data from localStorage
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Teacher",
    role: "TEACHER",
    email: "teacher@example.com",
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    setShowLogoutModal(false);
    navigate("/login");
  };

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-amber-50 to-white dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-800">
      {/* Header Section */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-emerald-100 dark:border-gray-700 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Logo and Brand */}
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-700 transition-colors"
              >
                {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l-9 5m9-5v9" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">ClassPlus</h1>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Teacher Dashboard</p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              <NavLink
                to="/dashboard/rooms"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                      : "text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                  }`
                }
              >
                My Rooms
              </NavLink>
              <NavLink
                to="/dashboard/sessions"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                      : "text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                  }`
                }
              >
                All Sessions
              </NavLink>
              <NavLink
                to="/dashboard/analytics"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                      : "text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                  }`
                }
              >
                Analytics
              </NavLink>
            </nav>

            {/* Right side - Actions and Profile */}
            <div className="flex items-center space-x-3">
              {/* Notifications */}
              <button className="p-2 text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-white dark:border-gray-800"></span>
              </button>

              {/* Profile Dropdown */}
              <div 
                className="relative profile-dropdown-trigger"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className="flex items-center space-x-3 p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-gray-700/50 transition-colors group border border-transparent hover:border-emerald-200 dark:hover:border-gray-600"
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                >
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role?.toLowerCase()}</p>
                  </div>
                  <ProfileImageOrInitials
                    src={user.profilePicture}
                    alt={user.name}
                    name={user?.name}
                    className="w-8 h-8 rounded-full border-2 border-emerald-200 dark:border-emerald-800 group-hover:border-emerald-300 dark:group-hover:border-emerald-600 transition-colors shadow-sm"
                    avatarColorClass="bg-gradient-to-r from-emerald-500 to-amber-500"
                    textSizeClass="text-sm"
                  />
                </button>

                {/* Dropdown Menu */}
                {showProfileDropdown && (
                  <div 
                    className="profile-dropdown-menu absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-emerald-100 dark:border-gray-700 backdrop-blur-lg z-50 overflow-hidden"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* User Info */}
                    <div className="p-4 bg-gradient-to-r from-emerald-50 to-amber-50 dark:from-gray-700 dark:to-amber-900/20 border-b border-emerald-100 dark:border-gray-600">
                      <div className="flex items-center space-x-3">
                        <ProfileImageOrInitials
                          src={user.profilePicture}
                          alt={user.name}
                          name={user?.name}
                          className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-600 shadow-sm"
                          avatarColorClass="bg-gradient-to-r from-emerald-500 to-amber-500"
                          textSizeClass="text-sm"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user.email}</p>
                          <span className="inline-block mt-1 px-2 py-1 text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full capitalize">
                            {user.role?.toLowerCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Dropdown Items */}
                    <div className="p-2">
                      <button
                        onClick={() => navigate("/teacher/profile")}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-emerald-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors duration-150 group"
                      >
                        <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>View Profile</span>
                      </button>
                      <button
                        onClick={() => navigate("/dashboard/settings")}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-emerald-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors duration-150 group"
                      >
                        <Settings className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>Settings</span>
                      </button>
                      <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-150 group"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          {showMobileMenu && (
            <div className="lg:hidden py-4 border-t border-emerald-100 dark:border-gray-700">
              <nav className="flex flex-col space-y-2">
                <NavLink
                  to="/dashboard/rooms"
                  onClick={() => setShowMobileMenu(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                        : "text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                    }`
                  }
                >
                  My Rooms
                </NavLink>
                <NavLink
                  to="/dashboard/sessions"
                  onClick={() => setShowMobileMenu(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                        : "text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                    }`
                  }
                >
                  All Sessions
                </NavLink>
                <NavLink
                  to="/dashboard/analytics"
                  onClick={() => setShowMobileMenu(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                        : "text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                    }`
                  }
                >
                  Analytics
                </NavLink>
              </nav>
            </div>
          )}
        </div>
      </header>

     
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Welcome Back, {user.name}!
              </h1>
              <p className="text-emerald-100 text-lg">
                Ready to create engaging learning experiences today?
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <button 
                onClick={() => navigate("/dashboard/rooms/create")}
                className="inline-flex items-center px-6 py-3 bg-white text-emerald-700 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 hover:bg-emerald-50"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create New Room
              </button>
            </div>
          </div>
        </div>
      </div>

      

      <div className="max-w-screen-xl mx-auto px-4 py-8">
        <Outlet />
     </div>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
      />
    </div>
  );
}

export default DashboardLayout;