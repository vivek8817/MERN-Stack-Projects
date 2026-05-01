import { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";

const EditProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setForm(res.data.product);
    } catch (err) {
      console.log(err.response?.data?.message);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.patch(`/products/${id}`, form);
      navigate("/");
    } catch (err) {
      console.log(err.response?.data?.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} />
      <input name="price" value={form.price} onChange={handleChange} />
      <input name="description" value={form.description} onChange={handleChange} />
      <input name="category" value={form.category} onChange={handleChange} />
      <button type="submit">Update</button>
    </form>
  );
};

export default EditProducts;