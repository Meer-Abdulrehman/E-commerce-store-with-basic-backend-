import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const initialSignupState = {
  name: "",
  email: "",
  password: "",
  isSeller: false,
  isBuyer: false,
};

const initialSigninState = {
  email: "",
  password: "",
};

const Signup = () => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [signUpForm, setSignUpForm] = useState(initialSignupState);
  const [signInForm, setSignInForm] = useState(initialSigninState);
  const { signUp, signIn, loading, error, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const toggleForm = () => {
    setIsSignUp(!isSignUp);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const response = await signUp(signUpForm);
      toast.success(response?.message || "Account created successfully.");
      setSignUpForm(initialSignupState);
      // redirect based on chosen role (seller -> seller dashboard, buyer -> home)
      setTimeout(() => {
        if (signUpForm.isSeller || response?.isSeller) {
          navigate("/seller/dashboard");
        } else {
          navigate("/");
        }
      }, 800);
    } catch (err) {
      toast.error(err.message || "Unable to create account.");
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const response = await signIn(signInForm);
      toast.success(response?.message || "Signed in successfully.");
      setSignInForm(initialSigninState);
      setTimeout(() => {
        // if the authenticated user is a seller, send to seller dashboard
        if (response?.isSeller) {
          navigate("/seller/dashboard");
        } else {
          navigate("/");
        }
      }, 600);
    } catch (err) {
      toast.error(err.message || "Unable to sign in.");
    }
  };

  const onChange = (setter) => (event) => {
    setter((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-10 w-full max-w-md">
        {isSignUp ? (
          <>
            <h2 className="text-3xl font-bold mb-6 text-center">Sign Up</h2>
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={signUpForm.name}
                  onChange={onChange(setSignUpForm)}
                  placeholder="Your Name"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={signUpForm.email}
                  onChange={onChange(setSignUpForm)}
                  placeholder="Your Email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={signUpForm.password}
                  onChange={onChange(setSignUpForm)}
                  placeholder="Your Password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    id="isSeller"
                    type="checkbox"
                    name="isSeller"
                    checked={Boolean(signUpForm.isSeller)}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({
                        ...prev,
                        isSeller: e.target.checked,
                        // ensure mutual exclusivity
                        isBuyer: e.target.checked ? false : prev.isBuyer,
                      }))
                    }
                    className="h-4 w-4 text-orange-500"
                  />
                  <span className="text-gray-700 text-sm">I'm a seller</span>
                </label>

                <label className="flex items-center space-x-2">
                  <input
                    id="isBuyer"
                    type="checkbox"
                    name="isBuyer"
                    checked={Boolean(signUpForm.isBuyer)}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({
                        ...prev,
                        isBuyer: e.target.checked,
                        // ensure mutual exclusivity
                        isSeller: e.target.checked ? false : prev.isSeller,
                      }))
                    }
                    className="h-4 w-4 text-orange-500"
                  />
                  <span className="text-gray-700 text-sm">I'm a buyer</span>
                </label>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition duration-300 disabled:opacity-50"
              >
                {loading ? "Processing..." : "Sign Up"}
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-4 text-center">
              Already have an account?{" "}
              <span
                onClick={toggleForm}
                className="text-orange-500 cursor-pointer hover:underline"
              >
                Sign In
              </span>
            </p>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-6 text-center">Sign In</h2>
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={signInForm.email}
                  onChange={onChange(setSignInForm)}
                  placeholder="Your Email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={signInForm.password}
                  onChange={onChange(setSignInForm)}
                  placeholder="Your Password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition duration-300 disabled:opacity-50"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-4 text-center">
              Don't have an account?{" "}
              <span
                onClick={toggleForm}
                className="text-orange-500 cursor-pointer hover:underline"
              >
                Sign Up
              </span>
            </p>
          </>
        )}
        {error && (
          <div className="mt-4 text-center text-sm text-red-600">{error}</div>
        )}
      </div>
    </div>
  );
};

export default Signup;
