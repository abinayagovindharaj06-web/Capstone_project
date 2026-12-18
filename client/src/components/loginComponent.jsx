
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";

export const LoginComponent = () => {
  const navigate = useNavigate();

  // Get setToken and setUser from Context API
  const { setToken, setUser } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store token and user in Context API
      setToken(data.token);

      if (data.user) {
        setUser(data.user);
      }

      navigate("/dashbord");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="planner-card auth-card">

      <h2>Welcome Back!</h2>

      <p className="auth-description">
        Login to manage your study schedule.
      </p>

      {message && (
        <p className="planner-message">{message}</p>
      )}

      <form onSubmit={handleLogin}>

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      <p className="auth-footer">
        Don't have an account?{" "}
        <Link to="/register">Register here</Link>
      </p>

    </section>
  );
};
