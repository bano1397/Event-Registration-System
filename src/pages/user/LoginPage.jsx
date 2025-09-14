import React from "react";
import { userGoogleSignIn, userGitHubSignIn, userLogin } from "../../services/authService";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    const res = await userGoogleSignIn();
    if (res.success) {
      navigate("/user/events"); // go to events after login
    } else {
      alert(res.error);
    }
  };

  const handleGithubLogin = async () => {
    const res = await userGitHubSignIn();
    if (res.success) {
      navigate("/user/events");
    } else {
      alert(res.error);
    }
  };

  const handleAnonymousLogin = async () => {
    const res = await userLogin();
    if (res.success) {
      navigate("/user/events");
    } else {
      alert(res.error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <h1 className="text-2xl font-bold mb-6">Login to Continue</h1>
      <button
        onClick={handleGoogleLogin}
        className="px-4 py-2 bg-red-500 text-white rounded"
      >
        Continue with Google
      </button>
      <button
        onClick={handleGithubLogin}
        className="px-4 py-2 bg-gray-800 text-white rounded"
      >
        Continue with GitHub
      </button>
      <button
        onClick={handleAnonymousLogin}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Continue as Guest
      </button>
    </div>
  );
};

export default LoginPage;
