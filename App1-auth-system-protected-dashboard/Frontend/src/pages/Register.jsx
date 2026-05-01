import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [form, setform] = useState({
    name: "",
    password: "",
    email: "",
  });

  const [message, setMessage] = useState(""); // Success/Error message ke liye

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        form,
      );
      setMessage(res.data.message);
      setform({
        name: "",
        password: "",
        email: "",
      });
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div class="register-container">
      <h1 class="register-title">Register User</h1>
      {message && <p class="message">{message}</p>}
      <form class="register-form" onSubmit={submitForm}>
        <div class="form-group">
          <label for="name" class="form-label">
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            class="form-input"
            required
          />
        </div>

        <div class="form-group">
          <label for="email" class="form-label">
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            class="form-input"
            required
          />
        </div>

        <div class="form-group">
          <label for="password" class="form-label">
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            class="form-input"
            required
          />
        </div>

        <button type="submit" class="submit-btn">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
