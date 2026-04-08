import React, { useEffect, useState } from "react";
import { getSingleContact, updateContact } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast"; // ✅ added

const EditContact = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fname: "",
    lname: "",
    nmbr: "",
    loc: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const res = await getSingleContact(id);
      setForm(res.data.contact);
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await updateContact(id, form);

      if (res.data.success) {
        toast.success("Contact updated successfully ✏️"); // ✅ popup
        navigate("/contacts");
      } else {
        toast.error("Update failed ❌");
      }

    } catch (error) {
      toast.error("Error updating ❌");
    }
  };

  return (
    <div className="edit-container">
      <h2>Edit Contact</h2>

      <form onSubmit={handleUpdate} className="edit-form">
        <input name="fname" value={form?.fname || ""} onChange={handleChange} />
        <input name="lname" value={form?.lname || ""} onChange={handleChange} />
        <input name="nmbr" value={form?.nmbr || ""} onChange={handleChange} />
        <input name="loc" value={form?.loc || ""} onChange={handleChange} />

        <button>Update</button>
      </form>
    </div>
  );
};

export default EditContact;