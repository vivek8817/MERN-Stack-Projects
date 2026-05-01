import React, {useState, useContext} from 'react'
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const { getUser } = useContext(AuthContext);
const navigate = useNavigate();

  const [form, setform] = useState({
    email: "",
    password: "",
  })
  const [message, setmessage] = useState(''); // Success/Error message ke liye

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        form,
        { withCredentials: true }
      );

      await getUser(); // Login hote hi global state update karo
    navigate("/dashboard"); // Dashboard pe redirect karo


      setmessage(res.data.message);
      setform({
        email: "",
        password: "",
      });
    } catch (error) {
      setmessage(error.response?.data?.message || "Something went wrong");
    }
  }
  

  return (
    <div class="login-container">
  <h1 class="login-title">Login</h1>
  {message && <p className='message'>{message}</p>}
  <form class="login-form" onSubmit={submitForm}>
    <div class="login-group">
      <label for="email" class="login-label">Email:</label>
      <input 
        type="email" 
        id="email" 
        name="email" 
        value={form.email}
        onChange={handleChange}
        class="login-input" 
        required 
      />
    </div>

    <div class="login-group">
      <label for="password" class="login-label">Password:</label>
      <input 
        type="password" 
        id="password" 
        name="password"
        value={form.password} 
        onChange={handleChange}
        class="login-input" 
        required 
      />
    </div>

    <button type="submit" class="login-btn">Login</button>
  </form>
</div>

  )
}

export default Login