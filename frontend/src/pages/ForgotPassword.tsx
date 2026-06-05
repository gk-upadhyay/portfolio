import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data } = await axios.post("/api/auth/forgot-password", { email });
    setMessage(data.resetToken ? `Reset token (dev mode): ${data.resetToken}` : data.message);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Forgot Password</h2>
      {message && <p>{message}</p>}
      <div>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <button type="submit">Send Reset Link</button>
      <p><Link to="/login">Back to login</Link></p>
    </form>
  );
}
