import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post(`/api/auth/reset-password/${token}`, { password });
    setMessage("Password reset successful!");
    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Reset Password</h2>
      {message && <p>{message}</p>}
      <div>
        <input type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <button type="submit">Reset</button>
      <p><Link to="/login">Back to login</Link></p>
    </form>
  );
}
