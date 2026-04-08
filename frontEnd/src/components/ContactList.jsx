import React, { useEffect, useState } from "react";
import { getContacts, deleteContact } from "../services/api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const ContactList = () => {
  const [contacts, setContacts] = useState([]);

  const fetchData = async () => {
    const res = await getContacts();
    setContacts(res.data.contacts);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = (id) => {
    toast((t) => (
      <div style={{ textAlign: "center" }}>
        <p>Delete this contact?</p>

        <button
          style={{ marginRight: "10px" }}
          onClick={async () => {
            await deleteContact(id);
            toast.dismiss(t.id);
            toast.success("Deleted successfully 🗑️");
            fetchData();
          }}
        >
          Yes
        </button>

        <button onClick={() => toast.dismiss(t.id)}>
          No
        </button>
      </div>
    ));
  };

  return (
    <div className="container">
      <h2>All Contacts</h2>

      <Link to="/add">
        <button>Add Contact</button>
      </Link>

      {contacts?.map((c) => (
        <div key={c._id} className="contact-card">
          <div>
            <h3>{c.fname} {c.lname}</h3>
            <p>{c.nmbr}</p>
            <p>{c.loc}</p>
          </div>

          <div className="contact-actions">
            <Link to={`/edit/${c._id}`}>
              <button className="edit">Edit</button>
            </Link>

            <button
              className="delete"
              onClick={() => handleDelete(c._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;