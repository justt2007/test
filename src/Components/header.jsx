import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="bg-blue-500 text-white p-4 justify-between flex gap-4">
      <h1 className="text-2xl font-bold">Estella</h1>
      <nav>
        <ul className="flex gap-4">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Header;



