// import React, { useState } from "react";
// import { useAuth } from "../../context/UserContext";
// import Header from "../../components/Participant/Header";
// import TabNavigation from "../../components/Participant/TabNavigation";
// import JoinSessionTab from "../../components/Participant/JoinSessionTab";
// import ClassroomTab from "../../components/Participant/ClassroomTab";
// import LogoutModal from "../../components/LogoutModal";
// import { useNavigate } from "react-router-dom";

// const ParticipantHome = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState("join");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedClassroom, setSelectedClassroom] = useState(null);
//   const [showLogoutModal, setShowLogoutModal] = useState(false);
//   const navigate = useNavigate();

//   // Mock data for classrooms - replace with actual API call
//   const [rooms] = useState([
//     {
//       id: "1",
//       name: "Advanced React Development",
//       description:
//         "Learn advanced React patterns, hooks, and state management with Redux and Context API.",
//       teacherName: "Dr. Sarah Johnson",
//       teacherId: "teacher1",
//       sessionCount: 24,
//       enrolledStudents: 45,
//       hasActiveSession: true,
//       activeSessions: 1,
//       bannerImage: "/banner1.jpg",
//       subject: "Computer Science",
//       grade: "College",
//       createdAt: "2024-01-15",
//       lastActivity: "2024-03-15",
//     },
//     {
//       id: "2",
//       name: "Mathematics Grade 10",
//       description:
//         "Comprehensive mathematics course covering algebra, geometry, and trigonometry fundamentals.",
//       teacherName: "Prof. Michael Chen",
//       teacherId: "teacher2",
//       sessionCount: 18,
//       enrolledStudents: 32,
//       hasActiveSession: false,
//       activeSessions: 0,
//       bannerImage: "/banner2.jpg",
//       subject: "Mathematics",
//       grade: "10th Grade",
//       createdAt: "2024-02-01",
//       lastActivity: "2024-03-14",
//     },
//     {
//       id: "3",
//       name: "English Literature",
//       description:
//         "Explore classic and contemporary literature with critical analysis and creative writing.",
//       teacherName: "Ms. Emily Rodriguez",
//       teacherId: "teacher3",
//       sessionCount: 12,
//       enrolledStudents: 28,
//       hasActiveSession: true,
//       activeSessions: 2,
//       bannerImage: "/banner3.jpg",
//       subject: "English",
//       grade: "11th Grade",
//       createdAt: "2024-01-20",
//       lastActivity: "2024-03-15",
//     },
//     {
//       id: "4",
//       name: "Physics Fundamentals",
//       description:
//         "Understanding the principles of physics through practical experiments and theoretical concepts.",
//       teacherName: "Dr. Robert Kim",
//       teacherId: "teacher4",
//       sessionCount: 20,
//       enrolledStudents: 35,
//       hasActiveSession: false,
//       activeSessions: 0,
//       bannerImage: "/banner4.jpg",
//       subject: "Physics",
//       grade: "12th Grade",
//       createdAt: "2024-02-10",
//       lastActivity: "2024-03-13",
//     },
//     {
//       id: "5",
//       name: "World History",
//       description:
//         "Journey through major historical events and civilizations from ancient times to modern era.",
//       teacherName: "Prof. Lisa Thompson",
//       teacherId: "teacher5",
//       sessionCount: 15,
//       enrolledStudents: 40,
//       hasActiveSession: false,
//       activeSessions: 0,
//       bannerImage: "/banner5.jpg",
//       subject: "History",
//       grade: "9th Grade",
//       createdAt: "2024-01-25",
//       lastActivity: "2024-03-12",
//     },
//   ]);

//   // Filter rooms based on search term
//   const filteredRooms = rooms.filter(
//     (room) =>
//       room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       room.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       room.subject.toLowerCase().includes(searchTerm.toLowerCase()),
//   );

//   const handleClassroomSelect = (classroom) => {
//     setSelectedClassroom(classroom);
//     // TODO: Navigate to classroom details or sessions
//   };

//   const handleSearchChange = (term) => {
//     setSearchTerm(term);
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

//   // Session navigation now handled inside JoinSessionTab via context

//   // No longer render ParticipantSession here; handled by /participant/session route

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
//       <Header user={user} onLogout={handleLogout} />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Tab Navigation */}
//         <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm mb-8">
//           <TabNavigation
//             activeTab={activeTab}
//             setActiveTab={setActiveTab}
//             roomCount={rooms.length}
//           />

//           <div className="p-6">
//             {activeTab === "join" && <JoinSessionTab />}

//             {activeTab === "classrooms" && (
//               <ClassroomTab
//                 rooms={rooms}
//                 selectedClassroom={selectedClassroom}
//                 onClassroomSelect={handleClassroomSelect}
//                 onSearchChange={handleSearchChange}
//                 searchTerm={searchTerm}
//                 filteredRooms={filteredRooms}
//               />
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Logout Confirmation Modal */}
//       <LogoutModal
//         isOpen={showLogoutModal}
//         onClose={() => setShowLogoutModal(false)}
//         onConfirm={confirmLogout}
//       />
//     </div>
//   );
// };

// export default ParticipantHome;


import React, { useState } from "react";
import { useAuth } from "../../context/UserContext";
import { 
  Home, 
  Users, 
  LogOut, 
  Bell, 
  Settings, 
  BookOpen,
  Calendar,
  BarChart3,
  HelpCircle,
  Search,
  Filter,
  ChevronRight,
  BookMarked,
  GraduationCap
} from "lucide-react";
import TabNavigation from "../../components/Participant/TabNavigation";
import JoinSessionTab from "../../components/Participant/JoinSessionTab";
import ClassroomTab from "../../components/Participant/ClassroomTab";
import LogoutModal from "../../components/LogoutModal";
import { Link, useNavigate } from "react-router-dom";
import ClassPlusLogo from "../../assets/classplus1.png";
const ParticipantHome = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("join");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClassroom, setSelectedClassroom] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  // Mock data for classrooms
  const [rooms] = useState([
    {
      id: "1",
      name: "Advanced React Development",
      description: "Learn advanced React patterns, hooks, and state management with Redux and Context API.",
      teacherName: "Dr. Sarah Johnson",
      teacherId: "teacher1",
      sessionCount: 24,
      enrolledStudents: 45,
      hasActiveSession: true,
      activeSessions: 1,
      bannerImage: "/banner1.jpg",
      subject: "Computer Science",
      grade: "College",
      createdAt: "2024-01-15",
      lastActivity: "2024-03-15",
      backgroundColor: "bg-gradient-to-br from-emerald-600 to-emerald-700",
      icon: "💻"
    },
    {
      id: "2",
      name: "Mathematics Grade 10",
      description: "Comprehensive mathematics course covering algebra, geometry, and trigonometry fundamentals.",
      teacherName: "Prof. Michael Chen",
      teacherId: "teacher2",
      sessionCount: 18,
      enrolledStudents: 32,
      hasActiveSession: false,
      activeSessions: 0,
      bannerImage: "/banner2.jpg",
      subject: "Mathematics",
      grade: "10th Grade",
      createdAt: "2024-02-01",
      lastActivity: "2024-03-14",
      backgroundColor: "bg-gradient-to-br from-amber-600 to-amber-700",
      icon: "📐"
    },
    {
      id: "3",
      name: "English Literature",
      description: "Explore classic and contemporary literature with critical analysis and creative writing.",
      teacherName: "Ms. Emily Rodriguez",
      teacherId: "teacher3",
      sessionCount: 12,
      enrolledStudents: 28,
      hasActiveSession: true,
      activeSessions: 2,
      bannerImage: "/banner3.jpg",
      subject: "English",
      grade: "11th Grade",
      createdAt: "2024-01-20",
      lastActivity: "2024-03-15",
      backgroundColor: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      icon: "📚"
    },
    {
      id: "4",
      name: "Physics Fundamentals",
      description: "Understanding the principles of physics through practical experiments and theoretical concepts.",
      teacherName: "Dr. Robert Kim",
      teacherId: "teacher4",
      sessionCount: 20,
      enrolledStudents: 35,
      hasActiveSession: false,
      activeSessions: 0,
      bannerImage: "/banner4.jpg",
      subject: "Physics",
      grade: "12th Grade",
      createdAt: "2024-02-10",
      lastActivity: "2024-03-13",
      backgroundColor: "bg-gradient-to-br from-amber-500 to-amber-600",
      icon: "⚛️"
    },
    {
      id: "5",
      name: "World History",
      description: "Journey through major historical events and civilizations from ancient times to modern era.",
      teacherName: "Prof. Lisa Thompson",
      teacherId: "teacher5",
      sessionCount: 15,
      enrolledStudents: 40,
      hasActiveSession: false,
      activeSessions: 0,
      bannerImage: "/banner5.jpg",
      subject: "History",
      grade: "9th Grade",
      createdAt: "2024-01-25",
      lastActivity: "2024-03-12",
      backgroundColor: "bg-gradient-to-br from-emerald-600 to-emerald-700",
      icon: "🏛️"
    },
  ]);

  // Filter rooms based on search term
  const filteredRooms = rooms.filter(
    (room) =>
      room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      room.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      room.subject.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleClassroomSelect = (classroom) => {
    setSelectedClassroom(classroom);
    navigate(`/participant/classroom/${classroom.id}`, { state: { classroom } });
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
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

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <Home className="w-5 h-5" /> },
    { id: "join", label: "Join Session", icon: <BookOpen className="w-5 h-5" />, active: true },
    { id: "classrooms", label: "My Classrooms", icon: <GraduationCap className="w-5 h-5" /> },
    { id: "calendar", label: "Schedule", icon: <Calendar className="w-5 h-5" /> },
    { id: "analytics", label: "Progress", icon: <BarChart3 className="w-5 h-5" /> },
    { id: "bookmarks", label: "Saved", icon: <BookMarked className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/10">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-200 dark:bg-emerald-900/20 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-amber-200 dark:bg-amber-900/20 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-r border-emerald-100 dark:border-gray-700 transition-all duration-300 min-h-screen sticky top-0`}>
          <div className="p-6">
            {/* Logo */}
            <div className={`flex items-center ${isSidebarOpen ? 'justify-between' : 'justify-center'} mb-10`}>
              <div className={`flex items-center space-x-3 ${!isSidebarOpen && 'hidden'}`}>

                              <img src={ClassPlusLogo} className="h-8 transition-transform group-hover:scale-110" alt="ClassPlus Logo" />
                  
               
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">ClassPlus</h1>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-gray-700 transition-colors"
              >
                <ChevronRight className={`w-5 h-5 text-gray-600 dark:text-gray-300 transition-transform ${!isSidebarOpen && 'rotate-180'}`} />
              </button>
            </div>

            {/* User Profile */}
            <div className={`flex items-center ${isSidebarOpen ? 'space-x-3' : 'hidden'} mb-8 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl`}>
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0) || "S"}
              </div>
              {isSidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name || "Student"}</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400">Student Account</p>
                </div>
              )}
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center ${isSidebarOpen ? 'justify-start space-x-3 px-4' : 'justify-center'} py-3 rounded-xl transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  {item.icon}
                  {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              ))}
            </nav>

            {/* Divider */}
            <div className={`my-6 ${isSidebarOpen ? 'mx-4' : 'mx-2'} border-t border-emerald-100 dark:border-gray-700`}></div>

            {/* Bottom Navigation */}
            <div className="space-y-2">
              <Link to ="/profile" className={`w-full flex items-center ${isSidebarOpen ? 'justify-start space-x-3 px-4' : 'justify-center'} py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50 transition-colors`}>
                <Settings className="w-5 h-5" />
                {isSidebarOpen && <span className="text-sm font-medium">Settings</span>}
              </Link>
              <button className={`w-full flex items-center ${isSidebarOpen ? 'justify-start space-x-3 px-4' : 'justify-center'} py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50 transition-colors`}>
                <HelpCircle className="w-5 h-5" />
                {isSidebarOpen && <span className="text-sm font-medium">Help & Support</span>}
              </button>
              <button 
                onClick={handleLogout}
                className={`w-full flex items-center ${isSidebarOpen ? 'justify-start space-x-3 px-4' : 'justify-center'} py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors`}
              >
                <LogOut className="w-5 h-5" />
                {isSidebarOpen && <span className="text-sm font-medium">Sign Out</span>}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden">
          {/* Top Bar */}
          <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-emerald-100 dark:border-gray-700 sticky top-0 z-20">
            <div className="px-8 py-4">
              <div className="flex items-center justify-between">
                {/* Search Bar */}
                <div className="flex-1 max-w-2xl">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search classrooms, sessions, or teachers..."
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-emerald-100 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-900 dark:text-white"
                      value={searchTerm}
                      onChange={(e) => handleSearchChange(e.target.value)}
                    />
                    <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400">
                      <Filter className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center space-x-4 ml-6">
                  <button className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400">
                    <Bell className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                  </button>
                  
                </div>
              </div>
            </div>
          </header>

          {/* Content Area */}
          <div className="p-8">
            {/* Welcome Header */}
            <div className="mb-8">
              <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 text-white shadow-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-3">
                      Welcome back, {user?.name || "Student"}! 👋
                    </h1>
                    <p className="text-emerald-100 text-lg opacity-90">
                      {activeTab === "join" 
                        ? "Join a live session or access your learning materials"
                        : "Explore your classrooms and continue learning"
                      }
                    </p>
                  </div>
                  <div className="mt-6 md:mt-0 flex items-center space-x-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white">{rooms.length}</div>
                      <div className="text-emerald-200 text-sm">Classrooms</div>
                    </div>
                    <div className="w-px h-12 bg-emerald-500/30"></div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white">
                        {rooms.filter(r => r.hasActiveSession).length}
                      </div>
                      <div className="text-emerald-200 text-sm">Live Sessions</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Card */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-emerald-100 dark:border-gray-700 overflow-hidden">
              {/* Tab Navigation */}
              <div className="border-b border-emerald-100 dark:border-gray-700 px-8 pt-6">
                <div className="flex space-x-1">
                  <button
                    onClick={() => setActiveTab("join")}
                    className={`px-6 py-4 text-sm font-semibold rounded-t-xl transition-all duration-200 border-b-2 ${
                      activeTab === "join"
                        ? "text-emerald-700 dark:text-emerald-300 border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                        : "text-gray-600 dark:text-gray-400 border-transparent hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <BookOpen className="w-5 h-5" />
                      <span>Join Session</span>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab("classrooms")}
                    className={`px-6 py-4 text-sm font-semibold rounded-t-xl transition-all duration-200 border-b-2 ${
                      activeTab === "classrooms"
                        ? "text-emerald-700 dark:text-emerald-300 border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                        : "text-gray-600 dark:text-gray-400 border-transparent hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-gray-700/50"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <GraduationCap className="w-5 h-5" />
                      <span>My Classrooms ({rooms.length})</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {activeTab === "join" && <JoinSessionTab />}

                {activeTab === "classrooms" && (
                  <ClassroomTab
                    rooms={rooms}
                    selectedClassroom={selectedClassroom}
                    onClassroomSelect={handleClassroomSelect}
                    onSearchChange={handleSearchChange}
                    searchTerm={searchTerm}
                    filteredRooms={filteredRooms}
                  />
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
      />
    </div>
  );
};

export default ParticipantHome;