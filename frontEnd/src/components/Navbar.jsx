import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>ContactApp</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/contacts">Contacts</Link>
        <Link to="/add">Add</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
      </div>
    </nav>
  );
};

export default Navbar;