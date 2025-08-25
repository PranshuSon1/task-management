import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../api"

const Login = () => {
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await API.post('/login', { email, password });
    console.log('response :>> ', response);
    localStorage.setItem('token', response.data.token);
    navigate('/tasks');
} catch (error) {
    console.error('Login failed:', error);
  }
  }

  return (
    <>
    <div className=" container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" className="form-control mb2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" className="form-control mb2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="btn btn-primary mt-3">Login</button>
      </form>
    </div>
    </>
  )
}

export default Login