
export default function About() {
  return (
    <div className="page-about">

      <h1>Contact App Features</h1>

      <div className="crud-container">

        <div className="crud-box">
          <h2>C</h2>
          <p>Create Contact</p>
        </div>

        <div className="crud-box">
          <h2>R</h2>
          <p>Read Contacts</p>
        </div>

        <div className="crud-box">
          <h2>U</h2>
          <p>Update Contact</p>
        </div>

        <div className="crud-box">
          <h2>D</h2>
          <p>Delete Contact</p>
        </div>

      </div>

      <div className="flow">
        <p>➡ User performs CRUD operations on contacts</p>
      </div>

    </div>
  );
}