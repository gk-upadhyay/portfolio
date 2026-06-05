import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h2>Welcome to Fullstack TypeScript App</h2>
      <p>This project demonstrates JWT authentication with React and Node.js.</p>
      <Link to="/register">Get Started</Link>
    </div>
  );
}
