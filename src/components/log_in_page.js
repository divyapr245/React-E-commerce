import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import axios from 'axios';
import '../css/log_in_page.css'
import LoginWithGoogle from './google_login';
import { useNavigate } from "react-router-dom";
import { useUser } from '../context/UserContext';

function LogInPage() {
    const { refreshUser } = useUser(); 
    const [userData, setuserData] = useState({
                                        email: '',
                                        password: ''
                                    })
    let navigate = useNavigate();
    const [errors, setErrors] = useState({})
    const handeSubmit = (e) => {
        e.preventDefault();
        const data = { data: {
            email: userData.email,
            password: userData.password
        }
           
        }
        axios.post("http://localhost:3000/auth/login", data).then(async(response) => {
            sessionStorage.setItem("token", response.data.token);
            sessionStorage.setItem("expiry", JSON.stringify(response.data.token));
            setErrors({});
            await refreshUser();
            navigate("/")
            //window.location.href = "/";
        }).catch(error => {
            if (error.response && error.response.data.error) {
                setErrors(error.response.data.error); 
              } else {
                setErrors({ general: "An unexpected error occurred" });
              }
        });
    } 

  const handleChange = (e) => {
    const value = e.target.value;
    setuserData({
      ...userData,
      [e.target.name]: value
    });
    setErrors({});
  };
  return (
    <>
      <Form onSubmit={handeSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email"  name="email" value={userData.email} onChange={handleChange} placeholder="Enter email" />
          {errors.email && <p className="error">{errors.email}</p>}
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password"  name="password" value={userData.password} onChange={handleChange}  placeholder="Password" />
          {errors.password && <p className="error">{errors.password}</p>}
      </Form.Group>
      <Button variant="primary" type="submit">
          Submit
      </Button>
      </Form>
      <LoginWithGoogle/>
    </>
  );
}

export default LogInPage;