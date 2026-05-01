import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const CreateProduct = () => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products", form);
      navigate("/");
    } catch (err) {
      console.log(err.response?.data?.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" onChange={handleChange} placeholder="Title" />
      <input name="price" onChange={handleChange} placeholder="Price" />
      <input name="description" onChange={handleChange} placeholder="Description" />
      <input name="category" onChange={handleChange} placeholder="Category" />
      <button type="submit">Create</button>
    </form>
  );
};

export default CreateProduct;