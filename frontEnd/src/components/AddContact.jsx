import React, { useState } from "react";
import { createContact } from "../services/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AddContact = () => {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    nmbr: "",
    loc: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await createContact(form);

      if (res.data.success) {
        toast.success(res.data.message || "Contact created successfully ✅");
        navigate("/");
      } else {
        toast.error(res.data.message || "Failed to create contact ❌");
      }

    } catch (error) {
      const msg = error.response?.data?.message;
      toast.error(msg || "Something went wrong ❌");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Contact</h2>

      <form onSubmit={handleSubmit}>
        <input name="fname" placeholder="First Name" onChange={handleChange} required />
        <input name="lname" placeholder="Last Name" onChange={handleChange} required />
        <input name="nmbr" placeholder="Number" onChange={handleChange} required />

        {/* ✅ FIXED ENUM INPUT */}
  <select
  name="loc"
  onChange={handleChange}
  required
  style={{
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "1px solid #f0cfd6",
    outline: "none",
    fontSize: "14px",
    background: "linear-gradient(135deg, #fff0f6, #fdf6f0)",
    color: "#5d4037",
    cursor: "pointer",
    transition: "0.3s",
  }}
>
  <option value="">Select Type</option>
  <option value="sim">SIM</option>
  <option value="mobile">Mobile</option>
  <option value="email">Email</option>
</select>
        <button>Add</button>
      </form>
    </div>
  );
};

export default AddContact;