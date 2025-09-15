import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const clientId = "670263482784-0iufa94r6sm4rfmrgcv28354k0k2t0m5.apps.googleusercontent.com";

function LoginWithGoogle() {
  let navigate = useNavigate()
  const onSuccess = (response) => {
    console.log('Login Successful:', response);
    let token = response.credential
    let data = {token : token}
    axios.post("http://localhost:3000/auth/google_login", data).then((response) => {
      console.log(response.status, response.data.token);
      localStorage.setItem("token", JSON.stringify(response.data.token)); 
      localStorage.setItem("expiry", JSON.stringify(response.data.exp));
      navigate("/")
      }).catch(error => {
          if (error.response && error.response.data.error) {
              console.log("erors") 
            }
      });
  };

  const onError = () => {
    console.log('Login Failed');
  };

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div>
        <GoogleLogin
          onSuccess={onSuccess}
          onError={onError}
        />
      </div>
    </GoogleOAuthProvider>
  );
}

export default LoginWithGoogle;
