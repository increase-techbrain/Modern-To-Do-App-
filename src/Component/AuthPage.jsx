// components/AuthPage.jsx
import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function AuthPage({
  page,
  setCurrentPage,
  handleLogin,
  handleSignup,
  authError,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  signupName,
  setSignupName,
  signupEmail,
  setSignupEmail,
  signupPassword,
  setSignupPassword,
  signupPhone,
  setSignupPhone,
}) {
  const isLoginPage = page === "login";
  const title = isLoginPage ? "Login" : "Sign Up";
  const subtitle = isLoginPage
    ? "Welcome back! Login to access your tasks."
    : "Create your account and start organizing your tasks today.";
  const submitText = isLoginPage ? "Login" : "Create Account";
  const handleAuth = isLoginPage ? handleLogin : handleSignup;

  const OtherLink = () => (
    <p className="text-gray-600">
      {isLoginPage ? "Don't have an account? " : "Already have an account? "}
      <button
        onClick={() => setCurrentPage(isLoginPage ? "signup" : "login")}
        className="text-blue-600 font-semibold hover:underline"
      >
        {isLoginPage ? "Sign up here" : "Login here"}
      </button>
    </p>
  );

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{
        backgroundImage: `url(${isLoginPage ? "/u.png" : "/y.jpg"})`,
      }}
    >
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Auth Form */}
      <div className="relative z-10 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-10 w-full max-w-md mx-4">
        <button
          onClick={() => setCurrentPage("landing")}
          className="text-gray-600 hover:text-gray-900 mb-6 flex items-center gap-2"
        >
          <img src="b.png" alt="" className="w-6 h-6"/>  Back to home
        </button>

        <div className="mb-8 text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <CheckCircle2 className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
          </div>
          <p className="text-lg text-gray-600">{subtitle}</p>
        </div>

        {authError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {authError}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLoginPage && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your full name"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email {isLoginPage ? "" : <span className="text-red-500">*</span>}
            </label>
            <input
              type="email"
              value={isLoginPage ? loginEmail : signupEmail}
              onChange={(e) =>
                isLoginPage
                  ? setLoginEmail(e.target.value)
                  : setSignupEmail(e.target.value)
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password {isLoginPage ? "" : <span className="text-red-500">*</span>}
            </label>
            <input
              type="password"
              value={isLoginPage ? loginPassword : signupPassword}
              onChange={(e) =>
                isLoginPage
                  ? setLoginPassword(e.target.value)
                  : setSignupPassword(e.target.value)
              }
              onKeyPress={(e) => e.key === "Enter" && handleAuth(e)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Enter your password"
            />
          </div>

          {!isLoginPage && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                value={signupPhone}
                onChange={(e) => setSignupPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your phone number"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            {submitText}
          </button>
        </form>

        <div className="mt-6 text-center">
          <OtherLink />
        </div>
      </div>
    </div>
  );
}
