import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#111827] p-5 space-y-4">
      <h1 className="text-xl font-bold">SocialDash</h1>
      <nav className="space-y-2">
        <Link to="/">Home</Link>
        <Link to="/messages">Messages</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
    </div>
  );
}
