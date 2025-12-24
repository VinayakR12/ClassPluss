import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/UserContext.jsx";
import safeToast from "../utils/toastUtils";
import api from "../utils/api.js";
import { useSubmitDebounce } from "../hooks/useDebounce.js";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();
  const BACKEND_URL = import.meta.env.VITE_BACKEND_BASE_URL || "http://localhost:3000";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle OAuth error from URL parameters
  useEffect(() => {
    const oauthError = searchParams.get("oauth_error");
    if (oauthError) {
      safeToast.error(decodeURIComponent(oauthError));
      const newUrl = new URL(window.location);
      newUrl.searchParams.delete("oauth_error");
      window.history.replaceState({}, '', newUrl);
    }
  }, [searchParams]);

  // Debounced login submission
  const { execute: debouncedLogin } = useSubmitDebounce(async () => {
    setIsLoading(true);
    const pending = safeToast.loading("Signing in...");
    try {
      const res = await api.post("/api/auth/login", {
        email: username,
        password,
      });
      let data = res.data || {};
      if (res.status === 200 && data.user && data.accessToken) {
        login(data.user, data.accessToken);
        safeToast.dismiss(pending);
        safeToast.success("Welcome back! Redirecting...");
        
        const redirectTo = searchParams.get("redirect");
        if (redirectTo) {
          navigate(redirectTo, { replace: true });
        } else if (data.user?.role === "TEACHER") {
          navigate("/dashboard", { replace: true });
        } else if (data.user?.role === "STUDENT") {
          navigate("/participant/home", { replace: true });
        } else {
          navigate("/dashboard", { replace: true });
        }
      } else {
        safeToast.dismiss(pending);
        safeToast.error(
          data.message || "Login failed. Please check your credentials and try again.",
        );
      }
    } catch (err) {
      safeToast.dismiss(pending);
      if (err.response) {
        const { status, data } = err.response;
        if (status === 403 && data?.requiresVerification) {
          if (data.step === 1) {
            safeToast.success("Please verify your email to continue");
            setTimeout(() => {
              navigate("/verify", {
                replace: true,
                state: {
                  step: 1,
                  email: username,
                  google: false,
                  oauth: false,
                  emailSent: data.emailSent,
                  expiresIn: data.expiresIn,
                  toastShown: true,
                },
              });
            }, 1000);
          } else if (data.step === 2) {
            safeToast.success("Please complete your profile");
            setTimeout(() => {
              navigate("/verify", {
                replace: true,
                state: {
                  step: 2,
                  email: data.email,
                  google: false,
                  oauth: false,
                  toastShown: true,
                },
              });
            }, 1500);
          }
        } else {
          safeToast.error(data?.message || "Login failed. Please try again.");
        }
      } else {
        safeToast.error("Network error. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  }, 500);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      safeToast.error("Please fill in all fields");
      return;
    }
    debouncedLogin();
  };

  // Google login
  const { execute: debouncedGoogleLogin } = useSubmitDebounce(() => {
    localStorage.setItem("oauth_return_to", "login");
    localStorage.setItem("oauth_timestamp", Date.now().toString());

    const redirectTo = searchParams.get("redirect");
    if (redirectTo) {
      localStorage.setItem("oauth_redirect_to", redirectTo);
    }

    window.location.href = `${BACKEND_URL}/api/auth/google?redirect_to=login`;
  }, 1000);

  const handleGoogleLogin = () => {
    debouncedGoogleLogin();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Split Layout */}
      <div className="flex min-h-screen">
        {/* Left Side - Brand & Visual */}
        <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-emerald-600 to-emerald-700 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute bottom-32 right-24 w-24 h-24 bg-amber-300 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white rounded-full"></div>
          </div>
          
          <div className="relative z-10 flex flex-col justify-between p-12 text-white">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl backdrop-blur-sm flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l-9 5m9-5v9" />
                </svg>
              </div>
              <span className="text-xl font-bold">ClassPlus</span>
            </div>

            {/* Main Content */}
            <div className="max-w-md">
              <h1 className="text-4xl font-bold mb-6 leading-tight">
                Welcome to the Future of Classroom Engagement
              </h1>
              <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
                Join thousands of educators transforming their classrooms with interactive learning experiences that students love.
              </p>

              {/* Features List */}
              <div className="space-y-4">
                {[
                  { icon: "M13 10V3L4 14h7v7l9-11h-7z", text: "Create engaging sessions in seconds" },
                  { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", text: "Real-time student participation" },
                  { icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", text: "Track learning progress with analytics" }
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                      </svg>
                    </div>
                    <span className="text-emerald-50">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Text */}
            <div className="text-emerald-200 text-sm">
              Trusted by educators worldwide
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 lg:flex-none">
          <div className="mx-auto w-full max-w-sm lg:w-96">
            {/* Mobile Logo */}
            <div className="lg:hidden flex justify-center mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l-9 5m9-5v9" />
                  </svg>
                </div>
                <span className="text-2xl font-bold text-gray-900 dark:text-white">ClassPlus</span>
              </div>
            </div>

            {/* Form Header */}
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Sign in to your account
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Enter your credentials to continue
              </p>
            </div>

            {/* Login Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-gray-800 dark:text-white transition-colors duration-200"
                    placeholder="Enter your email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-gray-800 dark:text-white transition-colors duration-200"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember"
                    type="checkbox"
                    className="w-4 h-4 border border-gray-300 rounded bg-white dark:bg-gray-800 focus:ring-2 focus:ring-emerald-500 dark:border-gray-600"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Remember me
                  </label>
                </div>
                <a href="/forgot-password" className="text-sm font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </button>

              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
                  >
                    Sign up
                  </button>
                </p>
              </div>
            </form>

            {/* Divider */}
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-900 text-gray-500">Or continue with</span>
                </div>
              </div>

              {/* Google Sign In */}
              <div className="mt-6">
                <button
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                  className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </button>
              </div>
            </div>

            {/* Mobile Features */}
            <div className="mt-12 lg:hidden">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Why educators love ClassPlus
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {[
                    { text: "Instant setup", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
                    { text: "Live engagement", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
                    { text: "Real-time analytics", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
                    { text: "Secure & private", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                      </svg>
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;