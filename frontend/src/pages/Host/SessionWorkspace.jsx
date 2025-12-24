import React, { useEffect, useRef, useCallback, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { io } from "socket.io-client";
import { Monitor, Smartphone } from "lucide-react";

// * Components imports
import SessionHeader from "../../components/Host/sessionWorkspace/SessionHeader";
import MainContent from "../../components/Host/sessionWorkspace/MainContent";
import PollManager from "../../components/Host/sessionWorkspace/PollManager";
import QAManager from "../../components/Host/sessionWorkspace/QAManager";
import ParticipantList from "../../components/Host/sessionWorkspace/ParticipantList";
import QuickActions from "../../components/Host/sessionWorkspace/QuickActions";
import QRJoinView from "../../components/Host/sessionWorkspace/QRJoinView";
import { useHostSession } from "../../context/HostSessionContext.jsx";
import axios from "axios";
// * API import
import api from "../../utils/api.js";

const BACKEND_BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL || "http://localhost:5000";

const SOCKET_URL = BACKEND_BASE_URL + "/sessions";

// Participants state will be fetched from backend

// !remove in production
// Mock questions data
const MOCK_QUESTIONS = [
  {
    id: "q1",
    text: "What is the difference between SQL and NoSQL databases?",
    studentName: "Alice Johnson",
    isAnonymous: false,
    timestamp: new Date().toISOString(),
    upvotes: 3,
    answered: false,
  },
  {
    id: "q2",
    text: "How do you implement authentication in a web app?",
    studentName: "",
    isAnonymous: true,
    timestamp: new Date().toISOString(),
    upvotes: 7,
    answered: true,
  },
];

// !remove in production
// Mock session data fallback
const MOCK_SESSION_DATA = {
  _id: "session123",
  title: "Introduction to Web Development",
  code: "ABC123",
  description: "Learn the basics of HTML, CSS, and JavaScript",
  maxStudents: 50,
  startAt: new Date().toISOString(),
  roomId: "room1",
  roomName: "Computer Science 101",
};

// * Main Session Workspace Component
const SessionWorkspace = () => {
  // * Router hooks
  const navigate = useNavigate();
  const location = useLocation();

  // Use HostSessionContext for all state
  const {
    socketRef,

    sessionData,
    setSessionData,

    activeView,
    setActiveView,

    participantsList,
    setParticipantsList,

    questions,
    setQuestions,

    activePoll,
    setActivePoll,

    pastPolls,
    setPastPolls,

    showPollForm,
    setShowPollForm,

    showConfirmClose,
    setShowConfirmClose,

    broadcastMessage,
    setBroadcastMessage,

    broadcastStatus,
    setBroadcastStatus,

    showBroadcastForm,
    setShowBroadcastForm,

    resetHostSession,
  } = useHostSession();

  // * Participant List Collapse State
  const [isParticipantListOpen, setIsParticipantListOpen] = useState(true);

  // * Mobile Detection
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // * Load session data from navigation state
  useEffect(() => {
    // * Getting Session Data from navigation state
    if (location.state?.sessionData) {
      // * Get State passed via navigation
      const passedSessionData = location.state.sessionData;
      const passedroomName = location.state.roomName;

      // * Debug log

      // * RoomId and RoomName handling
      const roomId = passedSessionData.roomId;
      const roomName = passedroomName ? passedroomName : "Unknown Room";

      // * Session Data with Room Name Object
      const newSessionData = {
        ...passedSessionData,
        roomName: roomName,
      };

      // * Set session data in context
      setSessionData(newSessionData);
      // * Set Questions in context (mock data for now)
      setQuestions(MOCK_QUESTIONS);
    } else {
      // * Use mock data as fallback
    }
  }, [location]);

  // * Debug log session data changes
  useEffect(() => {}, [sessionData]);

  // Fetch participants from backend with debouncing
  const fetchTimeoutRef = useRef(null);

  const fetchParticipants = useCallback(
    (sessionCode) => {
      // Clear any existing timeout
      if (fetchTimeoutRef.current) {
        clearTimeout(fetchTimeoutRef.current);
      }

      // Set a new timeout (300ms debounce)
      fetchTimeoutRef.current = setTimeout(async () => {
        try {
          const res = await api.get(
            `/api/sessions/code/${sessionCode}/participants`,
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
              },
            },
          );
          setParticipantsList(res.data);
        } catch (err) {
          console.error("Failed to fetch participants:", err);
          setParticipantsList([]);
        }
      }, 300); // 300ms debounce time
    },
    [BACKEND_BASE_URL, setParticipantsList],
  );

  // Connect to socket.io backend on mount
  useEffect(() => {
    if (!sessionData?.code) return;
    // Fetch participants initially
    fetchParticipants(sessionData.code);
    // Fetch questions for this session
    const fetchQuestions = async () => {
      try {
        const res = await api.get(`/api/questions/session/${sessionData._id}`);

        // Normalize backend question shape to frontend expected fields
        const normalized = (res.data.questions || []).map((q) => ({
          id: q._id,
          text: q.text,
          upvotes: q.upvotes || 0,
          answered: !!q.isAnswered,
          isAnonymous: !!q.isAnonymous,
          studentName: q?.authorName || "N/A",
          timestamp: q.createdAt,
        }));
        setQuestions(normalized);
      } catch (err) {
        console.error("Failed to fetch questions:", err);
        setQuestions([]);
      }
    };
    fetchQuestions();
    // Connect only once
    if (!socketRef.current) {
      const token = localStorage.getItem("accessToken");
      socketRef.current = io(SOCKET_URL, {
        autoConnect: true,
        withCredentials: true,
        extraHeaders: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
    }
    const socket = socketRef.current;
    // Log teacher socket ID and connection status
    socket.on("connect", () => {
      console.log("🔌 Socket connected with ID:", socket.id);
    });
    socket.on("connect_error", (err) => {
      console.error("❌ Socket connect_error:", err.message);
    });
    socket.on("disconnect", (reason) => {
      console.warn("🔌 Socket disconnected:", reason);
    });
    socket.on("reconnect", (attemptNumber) => {
      console.log("🔄 Socket reconnected after", attemptNumber, "attempts");
    });
    socket.on("reconnect_error", (error) => {
      console.error("❌ Socket reconnect failed:", error);
    });
    // Teacher joins session for presence
    socket.emit("join-session", {
      code: sessionData.code,
      participantId: "teacher1",
    });
    // Q&A socket listeners
    const onCreated = (payload) => {
      const q = payload.question;
      const normalized = {
        id: q._id,
        text: q.text,
        upvotes: q.upvotes || 0,
        answered: !!q.isAnswered,
        isAnonymous: !!q.isAnonymous,
        studentName: q.authorName || "N/A",
        timestamp: q.createdAt,
      };
      setQuestions((prev) => [normalized, ...prev]);
    };
    const onUpdated = (payload) => {
      const q = payload.question;
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === q._id
            ? {
                ...item,
                text: q.text || item.text,
                answered: !!q.isAnswered,
              }
            : item,
        ),
      );
    };
    const onDeleted = (payload) => {
      const { questionId } = payload;
      setQuestions((prev) => prev.filter((item) => item.id !== questionId));
    };
    const onUpvoted = (payload) => {
      const { questionId, delta } = payload;
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === questionId
            ? { ...item, upvotes: (item.upvotes || 0) + delta }
            : item,
        ),
      );
    };
    const onAnswered = (payload) => {
      const { questionId } = payload;
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === questionId ? { ...item, answered: true } : item,
        ),
      );
    };

    socket.on("qna:question:created", onCreated);
    socket.on("qna:question:updated", onUpdated);
    socket.on("qna:question:deleted", onDeleted);
    socket.on("qna:question:upvoted", onUpvoted);
    socket.on("qna:question:answered", onAnswered);
    // Listen for room members
    socket.on("room:members", (data) => {});
    // Listen for participant count updates
    socket.on("participants:update", (data) => {
      // Refetch participants list whenever count changes
      fetchParticipants(sessionData.code);
    });
    // Optionally listen for broadcasted messages (if needed)
    socket.on("broadcast:message", (payload) => {
      // You can handle incoming broadcast messages here if needed
      // e.g., show a notification or update a chat
    });
    return () => {
      try {
        socket.emit("leave-session", {
          code: sessionData.code,
          participantId: "teacher1",
        });
      } catch {}
      socket.off("room:members");
      socket.off("participants:update");
      socket.off("broadcast:message");
      socket.off("qna:question:created", onCreated);
      socket.off("qna:question:updated", onUpdated);
      socket.off("qna:question:deleted", onDeleted);
      socket.off("qna:question:upvoted", onUpvoted);
      socket.off("qna:question:answered", onAnswered);
      socket.off("connect");
      socket.off("connect_error");
      socket.off("disconnect");
      socket.disconnect();
      socketRef.current = null;

      // Clear any pending fetch timeout
      if (fetchTimeoutRef.current) {
        clearTimeout(fetchTimeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionData?.code, fetchParticipants]);

  // Broadcast message to all students
  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    const socket = socketRef.current;
    if (!socket) return;
    socket.emit("broadcast:teacher", {
      code: sessionData.code,
      teacherId: "teacher1",
      message: broadcastMessage,
    });
    setBroadcastStatus("Message sent!");
    setTimeout(() => setBroadcastStatus(""), 2000);
    setBroadcastMessage("");
    setShowBroadcastForm(false);
  };

  // Calculate the session duration
  const calculateDuration = () => {
    const startTime = new Date(sessionData.startAt);
    const currentTime = new Date();
    const diffMs = currentTime - startTime;
    const diffMins = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  // Format a name to get initials
  const getInitials = (name) => {
    return name
      .split(" ")
      .slice(0, 2) // Only take first 2 words
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  // Get background color based on name (for consistent colors)
  const getAvatarColor = (name) => {
    const colors = [
      "bg-blue-500",
      "bg-green-500",
      "bg-yellow-500",
      "bg-red-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
      "bg-teal-500",
    ];
    const hash = name.split("").reduce((acc, char) => {
      return acc + char.charCodeAt(0);
    }, 0);
    return colors[hash % colors.length];
  };

  // Handle upvoting a question
  const handleUpvoteQuestion = (questionId) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId ? { ...q, upvotes: q.upvotes + 1 } : q,
      ),
    );
  };

  // Handle marking a question as answered
  const handleMarkAnswered = async (questionId) => {
    try {
      await api.patch(`/api/questions/${questionId}/answer`);
      // Socket event will update all clients' state
    } catch (err) {
      console.error("Failed to mark question as answered:", err);
      alert("Failed to mark question as answered");
    }
  };

  // Handle kicking a participant (UI only, backend action not implemented here)
  const handleKickParticipant = (participantId) => {
    setParticipantsList(
      participantsList.map((p) =>
        p._id === participantId ? { ...p, kicked: true } : p,
      ),
    );
  };

  const handleEndSession = async () => {
    console.log("🔄 Starting session end process...");
    if (!sessionData?.code) {
      console.error("❌ No session code available");
      return;
    }

    try {
      // Step 1: Close session in database
      console.log("📡 Closing session in database...");
      const res = await api.post(
        `/api/sessions/code/${sessionData.code}/close`,
      );
      console.log("✅ Database session closed successfully");

      if (res.status !== 200) {
        throw new Error("Failed to close session in database");
      }

      // Step 2: Emit socket event with robust handling
      await handleSocketEndSession(sessionData.code);

      // Step 3: Cleanup and navigate
      console.log("🧹 Cleaning up session state...");
      resetHostSession();
      console.log("🏠 Navigating to dashboard...");
      navigate("/dashboard");
    } catch (err) {
      console.error("❌ Session end failed:", err);
      alert("Failed to close session. Please try again.");
    }
  };

  // Robust socket emission with retry logic and acknowledgment
  const handleSocketEndSession = (sessionCode) => {
    return new Promise((resolve, reject) => {
      const socket = socketRef.current;

      // Check if socket exists and is connected
      if (!socket) {
        console.warn("⚠️ Socket is null - session ended via API only");
        return resolve(); // Don't fail the entire process
      }

      if (!socket.connected) {
        console.warn("⚠️ Socket is disconnected - session ended via API only");
        return resolve(); // Don't fail the entire process
      }

      console.log("🔌 Socket is connected, attempting to emit session:end");

      let retryCount = 0;
      const maxRetries = 5;
      const retryDelay = 1000; // 1 second

      const attemptEmit = () => {
        console.log(
          `📡 Attempt ${retryCount + 1}/${maxRetries} - Emitting session:end`,
        );

        // Use acknowledgment to confirm server received the message
        const timeout = setTimeout(() => {
          console.warn(`⏱️ Attempt ${retryCount + 1} timed out (5s)`);
          retryOrResolve();
        }, 5000);

        socket.emit("session:end", { code: sessionCode }, (acknowledgment) => {
          clearTimeout(timeout);

          if (acknowledgment?.success) {
            console.log("✅ Session end confirmed by server");
            resolve();
          } else {
            console.warn(
              "⚠️ Server acknowledged but reported error:",
              acknowledgment,
            );
            retryOrResolve();
          }
        });
      };

      const retryOrResolve = () => {
        retryCount++;
        if (retryCount < maxRetries) {
          console.log(`🔄 Retrying in ${retryDelay}ms...`);
          setTimeout(attemptEmit, retryDelay);
        } else {
          console.warn("⚠️ Max retry attempts reached - proceeding anyway");
          resolve(); // Don't fail the entire process
        }
      };

      // Start the first attempt
      attemptEmit();
    });
  };

  const sessionDuration = calculateDuration();

  // Mobile View - Session management not available
  if (isMobile) {
    return (
      <div className="h-screen flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-xs w-full text-center">
          <Monitor className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Not Available on Mobile
          </h1>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Session management is not yet available on mobile. Please use a larger screen.
          </p>

          <button
            onClick={() => navigate('/dashboard')}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
<div className="bg-gradient-to-br from-emerald-50/50 to-amber-50/50 dark:from-gray-900 dark:to-gray-800 h-screen flex flex-col overflow-hidden">
  
  <SessionHeader
    sessionData={sessionData}
    sessionDuration={sessionDuration}
    onNavigateBack={() => navigate(-1)}
    onEndSession={() => setShowConfirmClose(true)}
    activeView={activeView}
    isParticipantListOpen={isParticipantListOpen}

  />

  {/* Main content area with improved layout */}
  <div className="mt-9 flex-1 flex overflow-hidden">
    {/* Main content area with enhanced background */}
    <div className="flex-1 mt-8 overflow-y-auto relative">
      {/* Gradient background overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/20 to-amber-50/10 dark:from-gray-900/50 dark:to-gray-800/50"></div>
      
      {/* Floating Quick Actions Menu - Enhanced */}
      <QuickActions
        questions={questions}
        onSetActiveView={setActiveView}
        activeView={activeView}
      />

      {/* Main Content Area with Cards */}
      <div className="relative z-10 p-6">
        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Participants Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-emerald-100 dark:border-purple-800/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Active Participants</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  {participantsList.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 3.75l-5.5 5.5-2.5-2.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Questions Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-emerald-100 dark:border-purple-800/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Questions</p>
                <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                  {questions.length}
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                  {questions.filter(q => !q.answered).length} pending
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Engagement Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-emerald-100 dark:border-purple-800/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Engagement</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  85%
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                  High activity
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>

          {/* Duration Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-emerald-100 dark:border-purple-800/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Duration</p>
                <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                  {sessionDuration}
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                  Live session
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {/* Main Content */}
          {activeView === "main" && <MainContent isParticipantListOpen={isParticipantListOpen} />}

          {/* Poll Manager */}
          <PollManager isParticipantListOpen={isParticipantListOpen} />

          {/* Q&A Manager */}
          <QAManager
            questions={questions}
            onUpvoteQuestion={handleUpvoteQuestion}
            onMarkAnswered={handleMarkAnswered}
            activeView={activeView}
            setActiveView={setActiveView}
            isParticipantListOpen={isParticipantListOpen}
          />

          {/* QR Join View */}
          <QRJoinView
            sessionData={sessionData}
            activeView={activeView}
            setActiveView={setActiveView}
          />

          {/* Quick Tools Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-emerald-100 dark:border-purple-800/30 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Quick Tools
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-gray-700 dark:to-purple-900/20 rounded-xl border border-emerald-200 dark:border-purple-800/30 hover:shadow-md transition-all duration-200 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">New Poll</span>
              </button>

              <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-700 dark:to-purple-900/20 rounded-xl border border-amber-200 dark:border-purple-800/30 hover:shadow-md transition-all duration-200 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Announce</span>
              </button>

              <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-gray-700 dark:to-purple-900/20 rounded-xl border border-emerald-200 dark:border-purple-800/30 hover:shadow-md transition-all duration-200 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Screenshot</span>
              </button>

              <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-700 dark:to-purple-900/20 rounded-xl border border-amber-200 dark:border-purple-800/30 hover:shadow-md transition-all duration-200 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Analytics</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Enhanced Participants Sidebar */}
    <div className="relative flex">
      {/* Toggle Button - Enhanced with theme */}
      <div className="group relative">
        <button
          onClick={() => setIsParticipantListOpen(!isParticipantListOpen)}
          className={`absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 z-50 p-2.5 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-110 ${
            isParticipantListOpen 
              ? "bg-gradient-to-r from-emerald-600 to-emerald-700" 
              : "bg-gradient-to-r from-amber-600 to-amber-700"
          } text-white`}
        >
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${
              isParticipantListOpen ? "rotate-0" : "rotate-180"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Enhanced Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-300 pointer-events-none z-[60] group-hover:scale-100 scale-95">
          <div className="bg-gradient-to-r from-emerald-600 to-amber-600 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-lg border border-emerald-700">
            {isParticipantListOpen ? "Hide Participants" : "Show Participants"}
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-emerald-600"></div>
          </div>
        </div>
      </div>

      {/* Enhanced Participants Panel */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden shadow-xl ${
          isParticipantListOpen 
            ? "w-80 opacity-100 translate-x-0 border-l border-emerald-100 dark:border-purple-800/30" 
            : "w-0 opacity-0 translate-x-full"
        }`}
      >
        {isParticipantListOpen && (
          <ParticipantList
            participants={participantsList}
            sessionData={sessionData}
            questions={questions}
            onKickParticipant={handleKickParticipant}
            onShowConfirmClose={() => setShowConfirmClose(true)}
            getInitials={getInitials}
            getAvatarColor={getAvatarColor}
            showBroadcastForm={showBroadcastForm}
            setShowBroadcastForm={setShowBroadcastForm}
            broadcastMessage={broadcastMessage}
            setBroadcastMessage={setBroadcastMessage}
            broadcastStatus={broadcastStatus}
            handleBroadcast={handleBroadcast}
          />
        )}
      </div>
    </div>
  </div>

  {/* Enhanced Confirmation Modal */}
  {showConfirmClose && (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full border border-emerald-100 dark:border-purple-800/30 overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/10 border-b border-red-200 dark:border-red-800/30">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                End Session?
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                This action cannot be undone
              </p>
            </div>
          </div>
        </div>
        
        {/* Modal Content */}
        <div className="px-6 py-5">
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Are you sure you want to end this session? All participants will be disconnected immediately.
          </p>
          
          <div className="space-y-3 mb-4">
            <div className="flex items-center text-sm p-3 bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-900/10 dark:to-amber-800/5 rounded-lg">
              <svg className="w-4 h-4 mr-3 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-700 dark:text-gray-300">
                {participantsList.length} participants will be disconnected
              </span>
            </div>
            
            <div className="flex items-center text-sm p-3 bg-gradient-to-r from-emerald-50 to-emerald-100/50 dark:from-emerald-900/10 dark:to-emerald-800/5 rounded-lg">
              <svg className="w-4 h-4 mr-3 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-700 dark:text-gray-300">
                Session analytics will be saved automatically
              </span>
            </div>
            
            <div className="flex items-center text-sm p-3 bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-900/10 dark:to-amber-800/5 rounded-lg">
              <svg className="w-4 h-4 mr-3 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-700 dark:text-gray-300">
                Duration: {sessionDuration}
              </span>
            </div>
          </div>
        </div>
        
        {/* Modal Footer */}
        <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-emerald-50/50 dark:from-gray-700/50 dark:to-purple-900/10 border-t border-emerald-100 dark:border-purple-800/30 flex justify-end space-x-3">
          <button
            onClick={() => setShowConfirmClose(false)}
            className="px-5 py-2.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 text-sm font-medium hover:-translate-y-0.5 hover:shadow-md"
          >
            Cancel
          </button>
          <button
            onClick={handleEndSession}
            className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-sm font-semibold"
          >
            End Session
          </button>
        </div>
      </div>
    </div>
  )}

  {/* Session Status Bar */}
  <div className="bg-white dark:bg-gray-800 border-t border-emerald-100 dark:border-purple-800/30 px-4 py-2">
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">Session Active</span>
        </div>
        <span className="text-gray-500 dark:text-gray-400">#{sessionData?.code}</span>
        <span className="text-amber-600 dark:text-amber-400">
          {questions.filter(q => !q.answered).length} pending questions
        </span>
      </div>
      <div className="flex items-center space-x-3">
        <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>
        <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</div>
  )}
export default SessionWorkspace;
