import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to Contact Manager 📱</h1>
      <p>Manage your contacts easily with full CRUD operations.</p>

      <div className="home-buttons">
        <Link to="/contacts"><button>View Contacts</button></Link>
        <Link to="/add"><button>Add Contact</button></Link>
      </div>
    </div>
  );
};

export default Home;