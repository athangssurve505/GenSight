import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
      <h1 className="text-xl font-semibold tracking-wide text-blue-400">
        GenSight
      </h1>

      <div className="flex gap-4">
        <Link
          to="/auth"
          className="px-4 py-2 rounded-md border border-slate-700 hover:bg-slate-800 transition"
        >
          Login
        </Link>
        <Link
          to="/auth"
          className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}
