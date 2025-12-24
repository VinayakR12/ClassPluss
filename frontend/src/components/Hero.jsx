// import React from "react";
// import { useNavigate } from "react-router-dom";

// function Hero() {
//   const navigate = useNavigate();

//   const handleGetStarted = () => {
//     navigate("/login");
//   };

//   const handleJoinSession = () => {
//     navigate("/participant/home");
//   };

//   return (
//     <div>
//       <section className="bg-white dark:bg-gray-900 mt-20">
//         <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-12">
//           <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
//             Engage Any Audience, Anywhere
//           </h1>

//           <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">
//             Run live polls, quizzes, and interactive Q&A to make every session
//             engaging - whether in classrooms, meetings, or large events.
//           </p>

//           <div className="flex flex-col mb-8 lg:mb-16 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
//             <button
//               onClick={handleGetStarted}
//               className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
//             >
//               Get Started
//             </button>

//             <button
//               onClick={handleJoinSession}
//               className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-blue-700 rounded-lg border border-blue-700 hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-blue-500 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
//             >
//               Join Session with Code
//             </button>
//           </div>

//           <div className="mt-20">
//             <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-4">
//               <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
//                 Who Can Use ClassPlus
//               </span>
//             </h2>
//             <p className="text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
//               Our platform is designed to meet the needs of various environments
//               where audience engagement is key
//             </p>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
//               <div className="p-6 rounded-xl bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
//                 <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full scale-125 w-16 h-16 flex items-center justify-center mx-auto mb-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-8 w-8 text-blue-600 dark:text-blue-400"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="font-bold text-xl text-center text-blue-600 dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-blue-300">
//                   Education
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300 text-center">
//                   Interactive classes. Engaged students.
//                 </p>
//               </div>

//               <div className="p-6 rounded-xl bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
//                 <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full scale-125 w-16 h-16 flex items-center justify-center mx-auto mb-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-8 w-8 text-blue-600 dark:text-blue-400"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="font-bold text-xl text-center text-blue-600 dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-blue-300">
//                   Corporate
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300 text-center">
//                   Engage teams and collect instant meeting feedback.
//                 </p>
//               </div>

//               <div className="p-6 rounded-xl bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
//                 <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-8 w-8 text-blue-600 dark:text-blue-400"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="font-bold text-xl text-center text-blue-600 dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-blue-300">
//                   Conferences
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300 text-center">
//                   Connect audiences with live polls and Q&A.
//                 </p>
//               </div>

//               <div className="p-6 rounded-xl bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
//                 <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-8 w-8 text-blue-600 dark:text-blue-400"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="font-bold text-xl text-center text-blue-600 dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-blue-300">
//                   Workshops
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300 text-center">
//                   Gamify learning and encourage collaboration.
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-24">
//             <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-4">
//               <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
//                 How It Works
//               </span>
//             </h2>
//             <p className="text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
//               Get started in minutes with our simple three-step process
//             </p>

//             <div className="max-w-4xl mx-auto relative">
//               {/* Connecting line - stops at step 3 */}
//               <div className="absolute left-8 top-10 w-1 bg-gradient-to-b from-blue-400 to-blue-500 h-[calc(66%)] rounded-full hidden md:block"></div>

//               {/* Step 1 */}
//               <div className="flex flex-col md:flex-row items-start mb-12 relative">
//                 <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0 shadow-lg z-10 mb-4 md:mb-0">
//                   1
//                 </div>
//                 <div className="md:ml-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg w-full md:w-auto transform transition-all duration-300 hover:shadow-xl">
//                   <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">
//                     Create a Session
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-4">
//                     Set up a new poll, quiz, or Q&A session in just seconds. No
//                     complicated setup required — works from any device with a
//                     browser.
//                   </p>
//                   <div className="inline-flex items-center text-blue-600 dark:text-blue-300 font-medium">
//                     <span>Start creating</span>
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-4 w-4 ml-1"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M9 5l7 7-7 7"
//                       />
//                     </svg>
//                   </div>
//                 </div>
//               </div>

//               {/* Step 2 */}
//               <div className="flex flex-col md:flex-row items-start mb-12 relative">
//                 <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0 shadow-lg z-10 mb-4 md:mb-0">
//                   2
//                 </div>
//                 <div className="md:ml-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg w-full md:w-auto transform transition-all duration-300 hover:shadow-xl">
//                   <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">
//                     Share Access Code or QR
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-4">
//                     Invite participants to join instantly by sharing a simple
//                     6-digit code or displaying the auto-generated QR code. No
//                     downloads or accounts needed for participants.
//                   </p>
//                   <div className="inline-flex items-center text-blue-600 dark:text-blue-300 font-medium">
//                     <span>View demo</span>
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-4 w-4 ml-1"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M9 5l7 7-7 7"
//                       />
//                     </svg>
//                   </div>
//                 </div>
//               </div>

//               {/* Step 3 */}
//               <div className="flex flex-col md:flex-row items-start relative">
//                 <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0 shadow-lg z-10 mb-4 md:mb-0">
//                   3
//                 </div>
//                 <div className="md:ml-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg w-full md:w-auto transform transition-all duration-300 hover:shadow-xl">
//                   <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">
//                     Engage in Real-Time
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-4">
//                     Launch polls, quizzes, and Q&A sessions with live results.
//                     Watch as responses appear instantly and visualize data with
//                     beautiful charts.
//                   </p>
//                   <div className="inline-flex items-center text-blue-600 dark:text-blue-300 font-medium">
//                     <span>Try it now</span>
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-4 w-4 ml-1"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M9 5l7 7-7 7"
//                       />
//                     </svg>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Hero;

import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/login");
  };

  const handleJoinSession = () => {
    navigate("/participant/home");
  };

  return (
    <div className="bg-gradient-to-br from-white via-emerald-50 to-amber-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-800">
      <section className="bg-transparent pt-24 pb-16">
        <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-12">
          {/* Main Hero Section */}
          <div className="mb-20">
            <div className="relative inline-block mb-6">
              <span className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full blur-lg opacity-30"></span>
              <span className="relative px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 rounded-full text-sm font-semibold">
                Trusted by educators worldwide
              </span>
            </div>
            
            <h1 className="mb-6 text-5xl font-extrabold tracking-tight leading-none text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
              Transform Learning with{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                Interactive Engagement
              </span>
            </h1>

            <p className="mb-10 text-xl font-normal text-gray-600 lg:text-2xl px-4 xl:px-48 dark:text-gray-300 leading-relaxed">
              Create dynamic classrooms with live polls, quizzes, and interactive Q&A sessions. 
              Make every lesson memorable and engaging for all students.
            </p>

            <div className="flex flex-col mb-16 space-y-6 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-6">
              <button
                onClick={handleGetStarted}
                className="group relative inline-flex justify-center items-center py-4 px-8 text-lg font-semibold text-white rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="relative z-10 flex items-center">
                  Get Started Free
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>

              <button
                onClick={handleJoinSession}
                className="group inline-flex justify-center items-center py-4 px-8 text-lg font-semibold text-emerald-700 dark:text-emerald-300 rounded-2xl border-2 border-amber-400 dark:border-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center">
                  <i className="fas fa-key mr-3 text-amber-500"></i>
                  Join Session with Code
                </span>
              </button>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-16">
              {[
                { number: "50K+", label: "Active Educators", bgColor: "bg-emerald-500" },
                { number: "2M+", label: "Students Engaged", bgColor: "bg-amber-500" },
                { number: "98%", label: "Satisfaction Rate", bgColor: "bg-emerald-500" },
                { number: "24/7", label: "Support Available", bgColor: "bg-amber-500" }
              ].map((stat, index) => (
                <div key={index} className="text-center p-6 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-emerald-100 dark:border-purple-800/30 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                  <div className={`text-2xl md:text-3xl font-bold ${stat.bgColor === 'bg-emerald-500' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'} mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Who Can Use Section */}
          <div className="mt-28 mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
                Designed for Modern{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Learning Environments
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
                Our platform adapts to various educational settings, enhancing engagement 
                and collaboration across all learning scenarios
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: "fas fa-graduation-cap",
                  title: "Classroom Education",
                  description: "Interactive lessons with real-time student feedback and engagement tracking",
                  bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600",
                  hoverColor: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                },
                {
                  icon: "fas fa-chalkboard-teacher",
                  title: "Higher Education",
                  description: "Large lecture engagement with polls, quizzes, and instant Q&A",
                  bgColor: "bg-gradient-to-br from-amber-500 to-amber-600",
                  hoverColor: "group-hover:text-amber-600 dark:group-hover:text-amber-400"
                },
                {
                  icon: "fas fa-users",
                  title: "Corporate Training",
                  description: "Engage teams with interactive sessions and instant feedback collection",
                  bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600",
                  hoverColor: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                },
                {
                  icon: "fas fa-laptop-code",
                  title: "Online Learning",
                  description: "Virtual classroom engagement with live interactions and collaborative tools",
                  bgColor: "bg-gradient-to-br from-amber-500 to-amber-600",
                  hoverColor: "group-hover:text-amber-600 dark:group-hover:text-amber-400"
                }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="group p-8 rounded-3xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-purple-900/10 border border-emerald-100 dark:border-purple-800/30 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3"
                >
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 ${item.bgColor === 'bg-gradient-to-br from-emerald-500 to-emerald-600' ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-amber-400 to-amber-500'} rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                    <div className={`relative ${item.bgColor} rounded-2xl w-20 h-20 flex items-center justify-center mx-auto shadow-lg`}>
                      <i className={`${item.icon} text-2xl text-white`}></i>
                    </div>
                  </div>
                  <h3 className={`font-bold text-2xl text-center text-gray-900 dark:text-white mb-4 ${item.hoverColor} transition-colors`}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works Section */}
          <div className="mt-28">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
                Simple Setup,{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Powerful Impact
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-xl max-w-3xl mx-auto">
                Get your interactive session running in minutes with our intuitive three-step process
              </p>
            </div>

            <div className="max-w-5xl mx-auto relative">
              {/* Decorative background elements */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-emerald-200 dark:bg-emerald-800/30 rounded-full blur-3xl opacity-40"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-200 dark:bg-amber-800/30 rounded-full blur-3xl opacity-40"></div>
              
              {/* Steps container */}
              <div className="relative space-y-12">
                {[
                  {
                    step: "1",
                    icon: "fas fa-plus-circle",
                    title: "Create a Session",
                    description: "Set up engaging polls, quizzes, or Q&A sessions in seconds. Choose from templates or create custom activities tailored to your lesson.",
                    action: "Start creating",
                    bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600",
                    iconBg: "bg-emerald-600",
                    textColor: "text-emerald-600 dark:text-emerald-400",
                    hoverTextColor: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                  },
                  {
                    step: "2",
                    icon: "fas fa-share-alt",
                    title: "Share Access Code",
                    description: "Invite students instantly with a simple 6-digit code or QR code. No downloads or accounts required - just pure engagement.",
                    action: "View demo",
                    bgColor: "bg-gradient-to-br from-amber-500 to-amber-600",
                    iconBg: "bg-amber-600",
                    textColor: "text-amber-600 dark:text-amber-400",
                    hoverTextColor: "group-hover:text-amber-600 dark:group-hover:text-amber-400"
                  },
                  {
                    step: "3",
                    icon: "fas fa-chart-line",
                    title: "Engage in Real-Time",
                    description: "Launch activities and watch live responses. Visualize student understanding with beautiful, real-time charts and analytics.",
                    action: "Try it now",
                    bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600",
                    iconBg: "bg-emerald-600",
                    textColor: "text-emerald-600 dark:text-emerald-400",
                    hoverTextColor: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                  }
                ].map((step, index) => (
                  <div key={index} className="flex flex-col lg:flex-row items-start gap-8 group">
                    {/* Step Number */}
                    <div className="flex-shrink-0 relative">
                      <div className={`relative w-20 h-20 ${step.bgColor} rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg transform group-hover:scale-110 transition-all duration-300 z-10`}>
                        {step.step}
                        <i className={`${step.icon} text-white text-lg absolute -top-2 -right-2 ${step.iconBg} rounded-full p-1`}></i>
                      </div>
                      {index < 2 && (
                        <div className="hidden lg:block absolute left-10 top-20 w-1 h-24 bg-gradient-to-b from-emerald-400 to-amber-400 rounded-full"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 border border-emerald-100 dark:border-purple-800/30 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-500 group-hover:border-emerald-300 dark:group-hover:border-emerald-600">
                      <h3 className={`text-2xl font-bold ${step.textColor} mb-4 flex items-center`}>
                        {step.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
                        {step.description}
                      </p>
                      <button className={`inline-flex items-center ${step.textColor} font-semibold text-lg ${step.hoverTextColor} transition-colors`}>
                        <span>{step.action}</span>
                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
                Powerful Features for{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Modern Education
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: "fas fa-poll",
                  title: "Live Polling",
                  description: "Real-time polls to gauge student understanding instantly",
                  bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600"
                },
                {
                  icon: "fas fa-trophy",
                  title: "Gamified Quizzes",
                  description: "Engage students with competitive, fun learning experiences",
                  bgColor: "bg-gradient-to-br from-amber-500 to-amber-600"
                },
                {
                  icon: "fas fa-comments",
                  title: "Interactive Q&A",
                  description: "Dynamic question sessions with upvoting and moderation",
                  bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600"
                },
                {
                  icon: "fas fa-chart-bar",
                  title: "Analytics Dashboard",
                  description: "Track engagement and learning outcomes with detailed insights",
                  bgColor: "bg-gradient-to-br from-amber-500 to-amber-600"
                },
                {
                  icon: "fas fa-mobile-alt",
                  title: "Mobile First",
                  description: "Works seamlessly on all devices with responsive design",
                  bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600"
                },
                {
                  icon: "fas fa-shield-alt",
                  title: "Secure & Private",
                  description: "Enterprise-grade security protecting student data and privacy",
                  bgColor: "bg-gradient-to-br from-amber-500 to-amber-600"
                }
              ].map((feature, index) => (
                <div key={index} className="group p-6 rounded-2xl bg-white dark:bg-gray-800 border border-emerald-100 dark:border-purple-800/30 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
                  <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${feature.icon} text-white text-xl`}></i>
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-32 text-center">
            <div className="relative rounded-3xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-12 shadow-2xl overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-amber-400/20 rounded-full"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Ready to Transform Your Classroom?
                </h3>
                <p className="text-emerald-100 text-xl mb-8 max-w-2xl mx-auto">
                  Join thousands of educators creating engaging, interactive learning experiences
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleGetStarted}
                    className="px-10 py-4 bg-white text-emerald-700 rounded-2xl font-semibold text-lg hover:bg-emerald-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Start Free Trial
                  </button>
                  <button
                    onClick={handleJoinSession}
                    className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-2xl font-semibold text-lg hover:bg-white/10 transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Join Demo Session
                  </button>
                </div>
                <p className="text-emerald-200 mt-6 text-sm">
                  No credit card required • Free forever plan available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;