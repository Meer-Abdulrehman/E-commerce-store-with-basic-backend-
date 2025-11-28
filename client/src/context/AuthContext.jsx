import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import httpClient from "../services/httpClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  const signIn = useCallback(async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const data = await httpClient("/users/signin", {
        method: "POST",
        body: credentials,
      });

      if (data?.token) {
        const profile = {
          _id: data._id,
          name: data.name,
          email: data.email,
          isSeller: data.isSeller || false,
          // treat non-seller as buyer by default if server doesn't provide explicit flag
          isBuyer: data.isBuyer ?? !Boolean(data.isSeller),
          seller: data.seller || null,
        };
        setToken(data.token);
        setUser(profile);
        localStorage.setItem("user", JSON.stringify(profile));
      }

      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const signUp = useCallback(
    async (payload) => {
      setLoading(true);
      setError(null);
      try {
        const data = await httpClient("/users/signup", {
          method: "POST",
          body: payload,
          token,
        });

        // if signup returns token and user info, store them
        if (data?.token) {
          const profile = {
            _id: data._id,
            name: data.name,
            email: data.email,
            isSeller: data.isSeller || false,
            // prefer payload.isBuyer if provided (user selected during signup), otherwise fall back to server flag
            isBuyer: payload?.isBuyer || data.isBuyer || false,
            seller: data.seller || null,
          };
          setToken(data.token);
          setUser(profile);
          localStorage.setItem("user", JSON.stringify(profile));
        }

        return data;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  const logout = useCallback(async () => {
    try {
      if (token) {
        await httpClient("/users/logout", {
          method: "POST",
          token,
        });
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Logout failed:", err.message);
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem("user");
    }
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      error,
      signIn,
      signUp,
      logout,
      // allow other contexts to update the user profile
      setUserProfile: setUser,
    }),
    [user, token, loading, error, signIn, signUp, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

export default AuthContext;
