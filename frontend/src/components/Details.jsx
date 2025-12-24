// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// function Details() {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState("engagement");
//   const [tabChanging, setTabChanging] = useState(false);

//   const handleTabChange = (tab) => {
//     if (tab === activeTab) return;
//     setTabChanging(true);
//     setTimeout(() => {
//       setActiveTab(tab);
//       setTabChanging(false);
//     }, 300);
//   };

//   useEffect(() => {
//     // Add the animation styles dynamically
//     const style = document.createElement("style");
//     style.textContent = `
//       @keyframes rise {
//         0% { height: 0; opacity: 0; }
//         100% { opacity: 1; }
//       }
//       .animate-rise {
//         animation: rise 0.8s ease-out forwards;
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   const handleLoginClick = () => {
//     navigate("/login");
//   };

//   return (
//     <div>
//       {/* What We Provide Section */}
//       <section className="relative py-24 overflow-hidden">
//         {/* Background Elements */}
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 z-0"></div>
//         <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200 dark:bg-blue-900/20 rounded-full filter blur-3xl opacity-30 z-0"></div>
//         <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-300 dark:bg-blue-800/20 rounded-full filter blur-3xl opacity-30 z-0"></div>

//         <div className="max-w-screen-xl mx-auto px-4 relative z-10">
//           <div className="text-center mb-20">
//             {/* <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 text-sm font-medium mb-4">
//               <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
//               Innovative Features
//             </span> */}
//             <h2 className="text-5xl font-extrabold mt-4 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 bg-clip-text text-transparent">
//               Elevate Your Interactions
//             </h2>
//             <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
//               Our platform transforms passive audiences into active participants
//               through powerful, intuitive tools that anyone can use
//             </p>
//           </div>

//           {/* Featured Tools - Tab Interface */}
//           <div className="mb-16 max-w-5xl mx-auto">
//             <div className="flex overflow-x-auto pb-4 hide-scrollbar mb-8 justify-center">
//               <div className="inline-flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
//                 <button
//                   onClick={() => handleTabChange("engagement")}
//                   disabled={tabChanging}
//                   className={`px-6 py-2.5 font-medium rounded-lg transition-all duration-300 ${
//                     activeTab === "engagement"
//                       ? "bg-white dark:bg-blue-700 text-blue-700 dark:text-white shadow-sm"
//                       : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
//                   } ${tabChanging ? "opacity-70 pointer-events-none" : ""}`}
//                 >
//                   Engagement Tools
//                 </button>
//                 <button
//                   onClick={() => handleTabChange("analytics")}
//                   disabled={tabChanging}
//                   className={`px-6 py-2.5 font-medium rounded-lg transition-all duration-300 ${
//                     activeTab === "analytics"
//                       ? "bg-white dark:bg-blue-700 text-blue-700 dark:text-white shadow-sm"
//                       : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
//                   } ${tabChanging ? "opacity-70 pointer-events-none" : ""}`}
//                 >
//                   Analytics
//                 </button>
//               </div>
//             </div>

//             <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
//               <div className="p-1 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600"></div>

//               <div className="relative min-h-[700px]">
//                 {/* Engagement Tab Content */}
//                 <div
//                   className={`absolute inset-0 p-8 md:p-12 transition-all duration-700 ease-in-out transform ${
//                     activeTab === "engagement"
//                       ? "translate-x-0 opacity-100 z-10"
//                       : "translate-x-full opacity-0 z-0"
//                   }`}
//                 >
//                   <div className="grid md:grid-cols-2 gap-12 items-center">
//                     <div>
//                       <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
//                         Interactive Audience Tools
//                       </h3>
//                       <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
//                         Create dynamic sessions that transform your audience
//                         from passive listeners to active participants with our
//                         suite of real-time engagement tools.
//                       </p>

//                       <div className="space-y-6">
//                         {[
//                           {
//                             title: "Live Polling & Quizzes",
//                             description:
//                               "Launch polls and quizzes with results that appear in real-time as participants respond.",
//                             icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
//                           },
//                           {
//                             title: "Q&A and Discussion",
//                             description:
//                               "Enable anonymous questions with upvoting to focus on what matters most to your audience.",
//                             icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
//                           },
//                           {
//                             title: "Word Clouds & Feedback",
//                             description:
//                               "Collect open-ended responses and visualize them in beautiful interactive displays.",
//                             icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
//                           },
//                         ].map((item, index) => (
//                           <div key={index} className="flex items-start">
//                             <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
//                               <svg
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 className="h-6 w-6 text-blue-600 dark:text-blue-400"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 stroke="currentColor"
//                               >
//                                 <path
//                                   strokeLinecap="round"
//                                   strokeLinejoin="round"
//                                   strokeWidth={2}
//                                   d={item.icon}
//                                 />
//                               </svg>
//                             </div>
//                             <div className="ml-4">
//                               <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
//                                 {item.title}
//                               </h4>
//                               <p className="mt-1 text-gray-600 dark:text-gray-300">
//                                 {item.description}
//                               </p>
//                             </div>
//                           </div>
//                         ))}
//                       </div>

//                       <div className="mt-8">
//                         <button
//                           onClick={handleLoginClick}
//                           className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                         >
//                           Try it yourself
//                           <svg
//                             className="ml-2 -mr-1 w-5 h-5"
//                             fill="currentColor"
//                             viewBox="0 0 20 20"
//                           >
//                             <path
//                               fillRule="evenodd"
//                               d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
//                               clipRule="evenodd"
//                             ></path>
//                           </svg>
//                         </button>
//                       </div>
//                     </div>

//                     {/* Visual Demo/Mockup for Engagement Tools */}
//                     <div className="relative">
//                       <div className="bg-gray-50 dark:bg-gray-700 rounded-xl shadow-lg p-6 transform rotate-1">
//                         <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 mb-4">
//                           <h4 className="text-center font-bold text-gray-800 dark:text-white mb-4">
//                             Which topic interests you most?
//                           </h4>

//                           <div className="space-y-3">
//                             {[
//                               {
//                                 label: "Interactive polls",
//                                 percent: 42,
//                                 color: "bg-blue-500",
//                               },
//                               {
//                                 label: "Live Q&A sessions",
//                                 percent: 28,
//                                 color: "bg-green-500",
//                               },
//                               {
//                                 label: "Data visualization",
//                                 percent: 18,
//                                 color: "bg-purple-500",
//                               },
//                               {
//                                 label: "Export & reporting",
//                                 percent: 12,
//                                 color: "bg-yellow-500",
//                               },
//                             ].map((option, idx) => (
//                               <div key={idx}>
//                                 <div className="flex justify-between text-sm mb-1">
//                                   <span className="font-medium text-gray-700 dark:text-gray-300">
//                                     {option.label}
//                                   </span>
//                                   <span className="text-gray-500 dark:text-gray-400">
//                                     {option.percent}%
//                                   </span>
//                                 </div>
//                                 <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
//                                   <div
//                                     className={`h-2.5 rounded-full ${option.color}`}
//                                     style={{ width: `${option.percent}%` }}
//                                   ></div>
//                                 </div>
//                               </div>
//                             ))}
//                           </div>

//                           <div className="text-right text-xs text-gray-500 dark:text-gray-400 mt-3">
//                             Total votes: 124
//                           </div>
//                         </div>

//                         <div className="text-center bg-blue-600 text-white py-2 px-6 rounded-lg text-sm font-medium inline-block">
//                           Live Results
//                         </div>
//                       </div>

//                       {/* Floating elements */}
//                       <div className="absolute -top-6 -right-6 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg shadow-sm p-3 transform -rotate-3">
//                         <div className="flex items-center space-x-2">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="h-5 w-5 text-yellow-500"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M13 10V3L4 14h7v7l9-11h-7z"
//                             />
//                           </svg>
//                           <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
//                             Results in seconds
//                           </span>
//                         </div>
//                       </div>

//                       <div className="absolute -bottom-4 -left-4 bg-green-100 dark:bg-green-900/30 rounded-lg shadow-sm p-3 transform rotate-2">
//                         <div className="flex items-center space-x-2">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="h-5 w-5 text-green-500"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
//                             />
//                           </svg>
//                           <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
//                             Works on any device
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Analytics Tab Content */}
//                 <div
//                   className={`absolute inset-0 p-8 md:p-12 transition-all duration-700 ease-in-out transform overflow-y-auto ${
//                     activeTab === "analytics"
//                       ? "translate-x-0 opacity-100 z-10"
//                       : "-translate-x-full opacity-0 z-0"
//                   }`}
//                 >
//                   <div className="grid md:grid-cols-2 gap-12 items-center">
//                     <div>
//                       <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
//                         Powerful Data Analytics
//                       </h3>
//                       <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
//                         Transform participant responses into actionable insights
//                         with our comprehensive analytics suite. Track
//                         engagement, measure learning outcomes, and identify
//                         trends.
//                       </p>

//                       <div className="space-y-6">
//                         {[
//                           {
//                             title: "Performance Dashboards",
//                             description:
//                               "View real-time metrics and comprehensive summaries of all your sessions in one intuitive dashboard.",
//                             icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
//                           },
//                           {
//                             title: "Progress Tracking",
//                             description:
//                               "Monitor individual and group performance over time with detailed progression charts and metrics.",
//                             icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
//                           },
//                           {
//                             title: "Custom Reports & Exports",
//                             description:
//                               "Generate detailed reports and export data in multiple formats for further analysis or sharing.",
//                             icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
//                           },
//                         ].map((item, index) => (
//                           <div key={index} className="flex items-start">
//                             <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
//                               <svg
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 className="h-6 w-6 text-blue-600 dark:text-blue-400"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 stroke="currentColor"
//                               >
//                                 <path
//                                   strokeLinecap="round"
//                                   strokeLinejoin="round"
//                                   strokeWidth={2}
//                                   d={item.icon}
//                                 />
//                               </svg>
//                             </div>
//                             <div className="ml-4">
//                               <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
//                                 {item.title}
//                               </h4>
//                               <p className="mt-1 text-gray-600 dark:text-gray-300">
//                                 {item.description}
//                               </p>
//                             </div>
//                           </div>
//                         ))}
//                       </div>

//                       <div className="mt-8">
//                         <button
//                           onClick={handleLoginClick}
//                           className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                         >
//                           View Analytics Demo
//                           <svg
//                             className="ml-2 -mr-1 w-5 h-5"
//                             fill="currentColor"
//                             viewBox="0 0 20 20"
//                           >
//                             <path
//                               fillRule="evenodd"
//                               d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
//                               clipRule="evenodd"
//                             ></path>
//                           </svg>
//                         </button>
//                       </div>
//                     </div>

//                     {/* Visual Demo/Mockup for Analytics */}
//                     <div className="relative">
//                       <div className="bg-gray-50 dark:bg-gray-700 rounded-xl shadow-lg p-6 transform rotate-1">
//                         {/* Session name */}
//                         <div className="bg-blue-600 text-white py-2 px-4 rounded-t-lg text-sm font-medium mb-3">
//                           <div className="flex justify-between items-center">
//                             <span>Session: React Basics</span>
//                             <span className="bg-white text-blue-600 rounded-full text-xs py-0.5 px-2">
//                               LIVE
//                             </span>
//                           </div>
//                         </div>

//                         <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 mb-4">
//                           <h4 className="text-center font-bold text-gray-800 dark:text-white mb-3">
//                             Response Analytics
//                           </h4>

//                           {/* Total participants banner */}
//                           <div className="bg-blue-50 dark:bg-blue-900/10 p-2 rounded-lg mb-3 flex justify-between items-center">
//                             <div className="flex items-center">
//                               <svg
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 className="h-5 w-5 text-blue-600 mr-2"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 stroke="currentColor"
//                               >
//                                 <path
//                                   strokeLinecap="round"
//                                   strokeLinejoin="round"
//                                   strokeWidth={2}
//                                   d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
//                                 />
//                               </svg>
//                               <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
//                                 Total Participants
//                               </span>
//                             </div>
//                             <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
//                               42
//                             </span>
//                           </div>

//                           {/* Leaderboard */}
//                           <div className="mt-4">
//                             <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
//                               Leaderboard
//                             </h5>
//                             <div className="space-y-3">
//                               {[
//                                 { name: "Alice", points: 950, rank: 1 },
//                                 { name: "Bob", points: 820, rank: 2 },
//                                 { name: "Charlie", points: 780, rank: 3 },
//                               ].map((student, idx) => (
//                                 <div
//                                   key={idx}
//                                   className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-2.5"
//                                 >
//                                   <div className="flex items-center">
//                                     <div
//                                       className={`w-6 h-6 rounded-full flex items-center justify-center text-xs text-white ${
//                                         student.rank === 1
//                                           ? "bg-yellow-500"
//                                           : student.rank === 2
//                                             ? "bg-gray-400"
//                                             : student.rank === 3
//                                               ? "bg-amber-700"
//                                               : "bg-blue-500"
//                                       } mr-2.5`}
//                                     >
//                                       {student.rank}
//                                     </div>
//                                     <span className="font-medium text-sm text-gray-800 dark:text-gray-200">
//                                       {student.name}
//                                     </span>
//                                   </div>
//                                   <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
//                                     {student.points} pts
//                                   </span>
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                         </div>

//                         <div className="text-center bg-blue-600 text-white py-2 px-6 rounded-lg text-sm font-medium inline-block">
//                           Download Report
//                         </div>
//                       </div>

//                       {/* Floating elements */}
//                       <div className="absolute -top-6 -right-6 bg-blue-100 dark:bg-blue-900/30 rounded-lg shadow-sm p-3 transform -rotate-3">
//                         <div className="flex items-center space-x-2">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="h-5 w-5 text-blue-500"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                             />
//                           </svg>
//                           <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
//                             Export data
//                           </span>
//                         </div>
//                       </div>

//                       <div className="absolute -bottom-4 -left-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg shadow-sm p-3 transform rotate-2">
//                         <div className="flex items-center space-x-2">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="h-5 w-5 text-blue-500"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
//                             />
//                           </svg>
//                           <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
//                             Weekly reports
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Demo Video Section */}
//           <section className="bg-gray-50 dark:bg-gray-800 py-16">
//             <div className="max-w-screen-xl mx-auto px-4">
//               <div className="gap-8 items-center py-8 px-4 mx-auto xl:gap-16 md:grid md:grid-cols-2 lg:px-6">
//                 <div className="mt-4 md:mt-0">
//                   <h2 className="mb-4 text-3xl tracking-tight font-bold text-gray-900 dark:text-white">
//                     See ClassPlus in Action
//                   </h2>
//                   <p className="mb-6 text-gray-500 md:text-lg dark:text-gray-400">
//                     Watch how ClassPlus transforms classroom engagement with
//                     real-time polls and interactive Q&A sessions. Create
//                     engaging learning experiences in seconds and boost
//                     participation instantly.
//                   </p>
//                   <a
//                     onClick={handleLoginClick}
//                     href="#"
//                     className="inline-flex items-center text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-blue-900"
//                   >
//                     Get started
//                     <svg
//                       className="ml-2 -mr-1 w-5 h-5"
//                       fill="currentColor"
//                       viewBox="0 0 20 20"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
//                         clipRule="evenodd"
//                       ></path>
//                     </svg>
//                   </a>
//                 </div>

//                 <div className="mt-8 md:mt-0 relative rounded-lg overflow-hidden shadow-xl">
//                   {/* Replace with actual video or placeholder */}
//                   <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <svg
//                         className="w-20 h-20 text-blue-700 opacity-80"
//                         fill="currentColor"
//                         viewBox="0 0 20 20"
//                         xmlns="http://www.w3.org/2000/svg"
//                       >
//                         <path
//                           fillRule="evenodd"
//                           d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
//                           clipRule="evenodd"
//                         ></path>
//                       </svg>
//                     </div>
//                     <img
//                       className="w-full h-auto opacity-70"
//                       src="/image.webp"
//                       alt="ClassPlus Demo Video Thumbnail"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Feature Highlights */}
//           <div className="mt-20">
//             <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-12">
//               Why educators and presenters choose ClassPlus
//             </h3>

//             <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//               {[
//                 {
//                   icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
//                   title: "Instant Setup",
//                   description: "Create sessions in seconds, not minutes",
//                 },
//                 {
//                   icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
//                   title: "Secure & Private",
//                   description: "GDPR-compliant with data protection",
//                 },
//                 {
//                   icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
//                   title: "Detailed Analytics",
//                   description: "Measure engagement and track progress",
//                 },
//                 {
//                   icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9",
//                   title: "Works Everywhere",
//                   description: "No downloads, works on all devices",
//                 },
//               ].map((feature, index) => (
//                 <div
//                   key={index}
//                   className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
//                 >
//                   <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400 mb-4">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-6 w-6"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d={feature.icon}
//                       />
//                     </svg>
//                   </div>
//                   <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
//                     {feature.title}
//                   </h4>
//                   <p className="text-gray-600 dark:text-gray-300 text-sm">
//                     {feature.description}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Details;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Details() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("engagement");
  const [tabChanging, setTabChanging] = useState(false);

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setTabChanging(true);
    setTimeout(() => {
      setActiveTab(tab);
      setTabChanging(false);
    }, 300);
  };

  useEffect(() => {
    // Add the animation styles dynamically
    const style = document.createElement("style");
    style.textContent = `
      @keyframes rise {
        0% { height: 0; opacity: 0; }
        100% { opacity: 1; }
      }
      .animate-rise {
        animation: rise 0.8s ease-out forwards;
      }
      @keyframes slideIn {
        0% { transform: translateX(100px); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
      }
      .animate-slide-in {
        animation: slideIn 0.6s ease-out forwards;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <div>
      {/* What We Provide Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-amber-50 to-white dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-800 z-0"></div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-200 dark:bg-emerald-900/20 rounded-full filter blur-3xl opacity-40 z-0"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-amber-200 dark:bg-amber-900/20 rounded-full filter blur-3xl opacity-40 z-0"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-emerald-300 to-amber-300 dark:from-purple-600/30 dark:to-amber-600/30 rounded-full filter blur-3xl opacity-20 z-0"></div>

        <div className="max-w-screen-xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-slide-in">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-amber-100 dark:from-emerald-900/30 dark:to-amber-900/30 text-emerald-800 dark:text-emerald-200 text-sm font-medium mb-6 border border-emerald-200 dark:border-emerald-800/30">
              <span className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full mr-2 animate-pulse"></span>
              Innovative Engagement Platform
            </span>
            <h2 className="text-5xl font-extrabold mt-4 bg-gradient-to-r from-emerald-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent">
              Transform Your Classroom Experience
            </h2>
            <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Empower every student to participate actively with our suite of intuitive tools designed 
              to make learning interactive, measurable, and unforgettable
            </p>
          </div>

          {/* Enhanced Tab Interface */}
          <div className="mb-16 max-w-6xl mx-auto">
            <div className="flex overflow-x-auto pb-4 hide-scrollbar mb-12 justify-center">
              <div className="inline-flex bg-gradient-to-r from-emerald-50 to-amber-50 dark:from-gray-800 dark:to-purple-900/20 p-2 rounded-2xl border border-emerald-100 dark:border-purple-800/30 shadow-lg">
                <button
                  onClick={() => handleTabChange("engagement")}
                  disabled={tabChanging}
                  className={`px-8 py-4 font-semibold rounded-xl transition-all duration-300 flex items-center space-x-3 ${
                    activeTab === "engagement"
                      ? "bg-white dark:bg-gradient-to-r dark:from-emerald-700 dark:to-amber-700 text-emerald-700 dark:text-white shadow-lg transform -translate-y-1"
                      : "text-gray-700 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50 hover:transform hover:-translate-y-0.5"
                  } ${tabChanging ? "opacity-70 pointer-events-none" : ""}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Engagement Tools</span>
                </button>
                <button
                  onClick={() => handleTabChange("analytics")}
                  disabled={tabChanging}
                  className={`px-8 py-4 font-semibold rounded-xl transition-all duration-300 flex items-center space-x-3 ${
                    activeTab === "analytics"
                      ? "bg-white dark:bg-gradient-to-r dark:from-emerald-700 dark:to-amber-700 text-emerald-700 dark:text-white shadow-lg transform -translate-y-1"
                      : "text-gray-700 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50 hover:transform hover:-translate-y-0.5"
                  } ${tabChanging ? "opacity-70 pointer-events-none" : ""}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>Analytics & Insights</span>
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 dark:border-purple-800/30">
              <div className="h-2 bg-gradient-to-r from-emerald-500 via-amber-500 to-emerald-500"></div>

              <div className="relative min-h-[700px]">
                {/* Engagement Tab Content */}
                <div
                  className={`absolute inset-0 p-8 md:p-12 transition-all duration-700 ease-in-out transform ${
                    activeTab === "engagement"
                      ? "translate-x-0 opacity-100 z-10"
                      : "translate-x-full opacity-0 z-0"
                  }`}
                >
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                        Interactive Learning Tools
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed">
                        Transform passive listeners into active participants with our real-time engagement suite. 
                        Create dynamic learning experiences that students love and remember.
                      </p>

                      <div className="space-y-6">
                        {[
                          {
                            title: "Live Polling & Quizzes",
                            description: "Launch interactive polls and quizzes with real-time results that appear instantly as students respond.",
                            icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                            color: "emerald"
                          },
                          {
                            title: "Q&A and Discussion",
                            description: "Enable anonymous questions with upvoting to focus on what matters most to your students.",
                            icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
                            color: "amber"
                          },
                          {
                            title: "Word Clouds & Feedback",
                            description: "Collect open-ended responses and visualize them in beautiful, interactive word cloud displays.",
                            icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
                            color: "emerald"
                          },
                        ].map((item, index) => (
                          <div key={index} className="flex items-start group hover:transform hover:-translate-y-1 transition-all duration-300">
                            <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br from-${item.color}-100 to-${item.color}-50 dark:from-${item.color}-900/30 dark:to-${item.color}-800/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-${item.color}-200 dark:border-${item.color}-800/30`}>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={`h-7 w-7 text-${item.color}-600 dark:text-${item.color}-400`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d={item.icon}
                                />
                              </svg>
                            </div>
                            <div className="ml-5">
                              <h4 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                {item.title}
                              </h4>
                              <p className="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-10">
                        <button
                          onClick={handleLoginClick}
                          className="group inline-flex items-center px-8 py-4 text-base font-medium rounded-2xl shadow-lg text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 transform hover:-translate-y-1 transition-all duration-300 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                        >
                          <span>Start Engaging Today</span>
                          <svg
                            className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Enhanced Visual Demo */}
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-2xl shadow-2xl p-8 transform rotate-1 border border-emerald-100 dark:border-purple-800/30">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-100 dark:border-gray-700">
                          <h4 className="text-center font-bold text-gray-800 dark:text-white mb-6 text-lg">
                            Which learning method works best for you?
                          </h4>

                          <div className="space-y-4">
                            {[
                              {
                                label: "Interactive polls",
                                percent: 65,
                                color: "bg-emerald-500",
                                votes: 84
                              },
                              {
                                label: "Live Q&A sessions",
                                percent: 45,
                                color: "bg-amber-500",
                                votes: 58
                              },
                              {
                                label: "Visual analytics",
                                percent: 38,
                                color: "bg-purple-500",
                                votes: 49
                              },
                              {
                                label: "Group discussions",
                                percent: 52,
                                color: "bg-blue-500",
                                votes: 67
                              },
                            ].map((option, idx) => (
                              <div key={idx} className="group hover:transform hover:-translate-y-0.5 transition-transform duration-200">
                                <div className="flex justify-between text-sm mb-2">
                                  <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                    {option.label}
                                  </span>
                                  <span className="text-gray-500 dark:text-gray-400 font-semibold">
                                    {option.percent}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3 overflow-hidden">
                                  <div
                                    className={`h-3 rounded-full ${option.color} transition-all duration-1000 ease-out`}
                                    style={{ width: `${option.percent}%` }}
                                  ></div>
                                </div>
                                <div className="text-right text-xs text-gray-400 dark:text-gray-500 mt-1">
                                  {option.votes} votes
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                              </svg>
                              Updated just now
                            </div>
                            <div className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 py-1 px-3 rounded-full text-sm font-medium inline-flex items-center">
                              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
                              Live Results
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Enhanced Floating Elements */}
                      <div className="absolute -top-4 -right-4 bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/30 dark:to-yellow-900/30 rounded-2xl shadow-lg p-4 transform -rotate-3 border border-amber-200 dark:border-amber-800/30">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">Instant Results</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">Updated in real-time</div>
                          </div>
                        </div>
                      </div>

                      <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 rounded-2xl shadow-lg p-4 transform rotate-2 border border-emerald-200 dark:border-emerald-800/30">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">Mobile Ready</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">Works on all devices</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Analytics Tab Content */}
                <div
                  className={`absolute inset-0 p-8 md:p-12 transition-all duration-700 ease-in-out transform overflow-y-auto ${
                    activeTab === "analytics"
                      ? "translate-x-0 opacity-100 z-10"
                      : "-translate-x-full opacity-0 z-0"
                  }`}
                >
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 bg-gradient-to-r from-amber-600 to-emerald-600 bg-clip-text text-transparent">
                        Powerful Learning Analytics
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed">
                        Transform student responses into actionable insights. Track engagement patterns, 
                        measure learning outcomes, and make data-driven decisions to improve your teaching.
                      </p>

                      <div className="space-y-6">
                        {[
                          {
                            title: "Performance Dashboards",
                            description: "Monitor real-time metrics and comprehensive session summaries with beautiful, intuitive visualizations.",
                            icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                            color: "amber"
                          },
                          {
                            title: "Progress Tracking",
                            description: "Follow individual and group performance evolution with detailed progression charts and learning analytics.",
                            icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
                            color: "emerald"
                          },
                          {
                            title: "Custom Reports & Exports",
                            description: "Generate comprehensive reports and export data in multiple formats for analysis, sharing, or presentations.",
                            icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                            color: "amber"
                          },
                        ].map((item, index) => (
                          <div key={index} className="flex items-start group hover:transform hover:-translate-y-1 transition-all duration-300">
                            <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br from-${item.color}-100 to-${item.color}-50 dark:from-${item.color}-900/30 dark:to-${item.color}-800/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-${item.color}-200 dark:border-${item.color}-800/30`}>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={`h-7 w-7 text-${item.color}-600 dark:text-${item.color}-400`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d={item.icon}
                                />
                              </svg>
                            </div>
                            <div className="ml-5">
                              <h4 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                                {item.title}
                              </h4>
                              <p className="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-10">
                        <button
                          onClick={handleLoginClick}
                          className="group inline-flex items-center px-8 py-4 text-base font-medium rounded-2xl shadow-lg text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 transform hover:-translate-y-1 transition-all duration-300 focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                        >
                          <span>Explore Analytics</span>
                          <svg
                            className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Enhanced Analytics Visual */}
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-2xl shadow-2xl p-8 transform -rotate-1 border border-amber-100 dark:border-purple-800/30">
                        {/* Session Header */}
                        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 px-6 rounded-t-xl -mx-6 -mt-6 mb-6">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="text-sm font-semibold">Advanced Mathematics</div>
                              <div className="text-xs opacity-90">Class Progress Dashboard</div>
                            </div>
                            <span className="bg-white text-amber-600 rounded-full text-xs py-1 px-3 font-bold animate-pulse">
                              LIVE
                            </span>
                          </div>
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-100 dark:border-gray-700">
                          <h4 className="text-center font-bold text-gray-800 dark:text-white mb-6 text-lg">
                            Class Performance Overview
                          </h4>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl p-4 text-center border border-emerald-200 dark:border-emerald-800/30">
                              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">87%</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">Avg. Score</div>
                            </div>
                            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-xl p-4 text-center border border-amber-200 dark:border-amber-800/30">
                              <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">94%</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">Participation</div>
                            </div>
                          </div>

                          {/* Leaderboard */}
                          <div className="mt-6">
                            <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center">
                              <svg className="w-4 h-4 mr-2 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                              </svg>
                              Top Performers
                            </h5>
                            <div className="space-y-3">
                              {[
                                { name: "Sarah Chen", points: 98, improvement: "+12%" },
                                { name: "Alex Rodriguez", points: 95, improvement: "+8%" },
                                { name: "Maya Patel", points: 92, improvement: "+15%" },
                              ].map((student, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-xl px-4 py-3 border border-gray-100 dark:border-gray-700 group hover:transform hover:-translate-y-0.5 transition-all duration-200"
                                >
                                  <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                                      idx === 0 ? "bg-gradient-to-br from-amber-500 to-yellow-500" :
                                      idx === 1 ? "bg-gradient-to-br from-gray-400 to-gray-500" :
                                      "bg-gradient-to-br from-amber-700 to-amber-800"
                                    } mr-3 shadow-lg`}>
                                      {idx + 1}
                                    </div>
                                    <div>
                                      <div className="font-semibold text-sm text-gray-800 dark:text-gray-200">{student.name}</div>
                                      <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{student.improvement}</div>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-lg font-bold text-amber-600 dark:text-amber-400">{student.points}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">points</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-center">
                          <button className="inline-flex items-center px-6 py-3 text-sm font-medium rounded-xl shadow-md text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 transform hover:-translate-y-0.5 transition-all duration-200">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Download Full Report
                          </button>
                        </div>
                      </div>

                      {/* Enhanced Floating Elements */}
                      <div className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 rounded-2xl shadow-lg p-4 transform -rotate-3 border border-emerald-200 dark:border-emerald-800/30">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">Export Data</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">Multiple formats</div>
                          </div>
                        </div>
                      </div>

                      <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/30 dark:to-yellow-900/30 rounded-2xl shadow-lg p-4 transform rotate-2 border border-amber-200 dark:border-amber-800/30">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">Weekly Reports</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">Automated</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Feature Highlights */}
          <div className="mt-24">
            <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-16">
              <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                Trusted by Educators Worldwide
              </span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                  title: "Instant Setup",
                  description: "Create engaging sessions in under 30 seconds",
                  color: "emerald"
                },
                {
                  icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                  title: "Secure & Private",
                  description: "Enterprise-grade security protecting student data",
                  color: "amber"
                },
                {
                  icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
                  title: "Smart Analytics",
                  description: "AI-powered insights and progress tracking",
                  color: "emerald"
                },
                {
                  icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9",
                  title: "Universal Access",
                  description: "Works seamlessly across all devices and platforms",
                  color: "amber"
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-lg p-8 transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-emerald-100 dark:border-purple-800/30"
                >
                  <div className={`inline-flex items-center justify-center p-4 bg-gradient-to-br from-${feature.color}-100 to-${feature.color}-50 dark:from-${feature.color}-900/30 dark:to-${feature.color}-800/20 rounded-2xl text-${feature.color}-600 dark:text-${feature.color}-400 mb-6 group-hover:scale-110 transition-transform duration-300 border border-${feature.color}-200 dark:border-${feature.color}-800/30`}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={feature.icon}
                      />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Details;