import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [serverError, setServerError] = useState("");

  function validate() {
    let valid = true;

    setEmailError("");
    setPasswordError("");
    setServerError("");

    if (email.trim() === "") {
      setEmailError("Please enter a valid email or mobile number.");
      valid = false;
    }

    if (password.length < 4 || password.length > 60) {
      setPasswordError(
        "Your password must contain between 4 and 60 characters."
      );
      valid = false;
    }

    return valid;
  }

  function login(e) {
    e.preventDefault();

    if (!validate()) return;

    axios
      .post("http://localhost:5000/login", {
        email: email,
        password: password
      })
      .then((res) => {
        if (res.data.success === true) {
          navigate("/dashboard");
        } else {
          setServerError(res.data.message);
        }
      })
      .catch(() => {
        setServerError("Something went wrong");
      });
  }

  return (
    <div className="min-h-screen bg-[url('/netflix-bg.jpg')] bg-cover bg-center relative">

      {/* NETFLIX LOGO */}
      <img
        src="/netflix-logo.png"
        alt="Netflix"
        className="absolute top-0 left-5 h-20 w-32 lg:top-0 lg:left-36 lg:h-32 lg:w-52"
      />

      <div className="min-h-screen pb-20 bg-black sm:bg-opacity-50 flex justify-center items-center">

        {/* login card */}
        <div className="rounded-md bg-black bg-opacity-70 w-[480px] p-16 mt-24">

          <h1 className="text-white text-3xl font-bold mb-8">Sign In</h1>

          <form onSubmit={login}>

            {/* EMAIL */}
            <input
              type="text"
              placeholder="Email or mobile number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full p-4 rounded bg-white bg-opacity-5 text-white border border-gray-500 outline-white
                ${emailError ? "border border-red-500" : ""}
              `}
            />
            {emailError && (
              <div className="text-red-500 text-sm mt-1 flex items-center">
                ❌ <span className="ml-2">{emailError}</span>
              </div>
            )}

            {/* PASSWORD */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full mt-4 p-4 rounded bg-white bg-opacity-5 text-white border border-gray-500 outline-white
                ${passwordError ? "border border-red-500" : ""}
              `}
            />
            {passwordError && (
              <div className="text-red-500 text-sm mt-1 flex items-center">
                ❌ <span className="ml-2">{passwordError}</span>
              </div>
            )}

            {/* SERVER ERROR */}
            {serverError && (
              <div className="text-red-500 text-sm mt-3">
                {serverError}
              </div>
            )}

            {/* SIGN IN */}
            <button type="submit" className="w-full bg-red-600 text-white py-2 rounded font-semibold mt-6 hover:opacity-90">Sign In</button>

            <div className="text-center text-gray-400 my-4">OR</div>

            <button type="button" className="w-full bg-white bg-opacity-20 text-white py-2 rounded hover:opacity-80">Use a sign-in code</button>
          </form>

          <div className="text-center mt-4">
            <span className="text-white underline cursor-pointer">Forgot password?</span>
          </div>

          <div className="flex items-center text-gray-300 text-sm mt-4">
            <input type="checkbox" className="w-4 h-4 bg-black border border-gray-500 rounded-sm accent-white cursor-pointer mr-3" />
            <span>Remember me</span>
          </div>

          <div className="text-gray-400 text-lg mt-6">New to Netflix?{" "}
            <span className="text-white cursor-pointer font-medium">Sign up now.</span>
          </div>

          <div className="text-gray-500 text-sm mt-3">This page is protected by Google reCAPTCHA to ensure you're not a bot.</div>

          <div className="text-blue-600 text-sm underline cursor-pointer mt-1">Learn more.</div>

        </div>
      </div>

      {/* footer*/}
      <div className="lg:py-16 bg-[#161616] text-[#BABABA] lg:text-md">
        <footer className="relative z-20 w-full text-sm px-10 md:px-10">
          <p className="mb-2 pt-5 lg:text-lg">Questions? Call 000-800-919-1694 (Toll-Free)</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 mb-4">
            <a className="underline cursor-pointer">FAQ</a>
            <a className="underline cursor-pointer">Help Centre</a>
            <a className="underline cursor-pointer">Terms of Use</a>
            <a className="underline cursor-pointer">Privacy</a>
            <a className="underline cursor-pointer">Cookie Preferences</a>
            <a className="underline cursor-pointer">Corporate Information</a>
          </div>

          <div className="inline-block relative mb-10 mt-4">
            <select className="appearance-none bg-black text-white border border-gray-500 px-10 py-2 rounded text-sm cursor-pointer">
              <option value="english">English</option>
              <option value="tamil">தமிழ்</option>
              <option value="hindi">हिन्दी</option>
            </select>

            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M10.77 5.33 10.5 6 9.34 8.94l-.57 1.44L7.33 14h1.78l.73-1.97h3.58l.74 1.97H16l-3.43-8.67zm-.15 4.6-.24.63h2.51l-1.26-3.35zm-1.1-5.09.1-.19h-3.2V2h-1.5v2.65H.55V6h3.77A11 11 0 0 1 0 10.43c.33.28.81.8 1.05 1.16 1.5-.91 2.85-2.36 3.88-4.02v5.1h1.49V7.52q.6.95 1.33 1.8l.57-1.43a12 12 0 0 1-1.34-1.9h2.09z"
                clipRule="evenodd"
              ></path>
            </svg>

            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white text-sm">
              ▼
            </div>
          </div>
        </footer>
      </div>

    </div>
  );
}

export default App;
