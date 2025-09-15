import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/sign_up_page.css'

function SignUpPage() {
    let navigate = useNavigate()
    const [country, setCountry] = useState([])
    const [state, setState] = useState([])
    const [city, setCity] = useState([])
    const [data, setData] = useState({
                                first_name: "",
                                last_name: "",
                                email: "",
                                password: "",
                                address: "",
                                country: "",
                                state: "",
                                city: ""
                            });
    useEffect(() => {
        const url = "http://localhost:3000/countries";
        axios.get(url)
        .then(response => {
            const countriesData = response.data.countries;
            
            if (countriesData && typeof countriesData === "object") {
            // Convert JSON object into an array of [key, value]
            const countryArray = Object.entries(countriesData);
            setCountry(countryArray);
            }
        })
        .catch(error => {
            console.error('Error:', error);
        });
    }, []);

    function selectState(params){
    const selectedCountryName = country.find(([key, _]) => key === params)?.[1] || "";
       const url = `http://localhost:3000/states?country_code=${params}`;
       axios.get(url)
        .then(response => {
            const stateData = response.data.states;
            
            if (stateData && typeof stateData === "object") {
            // Convert JSON object into an array of [key, value]
            const stateArray = Object.entries(stateData);
            setState(stateArray);
            setData(prevData => ({
                ...prevData,
                country: selectedCountryName,
                state: "", // Reset state when country changes
                city: "" // Reset city when country changes
            }));
            }
        })
        .catch(error => {
            console.error('Error:', error);
        });
    }

    function selectCity(params){
        const selectedStateName = state.find(([key, _]) => key === params)?.[1] || "";
        const url = `http://localhost:3000/cities?city_code=${params}`;
       axios.get(url)
        .then(response => {
            const cityData = response.data.cities;
            
            if (cityData && typeof cityData === "object") {
            // Convert JSON object into an array of [key, value]
            const cityArray = Object.entries(cityData);
            setCity(cityArray);
            setData(prevData => ({
                ...prevData,
                state: selectedStateName,
                city: ""
            }));
            }
        })
        .catch(error => {
            console.error('Error:', error);
        });
    }  

    const handleCityChange = (event) => {
        const selectedCityCode = event.target.value;
        const selectedCityName = city.find(([key, _]) => key === selectedCityCode)?.[1] || "";
    
        setData(prevData => ({
            ...prevData,
            city: selectedCityName, // Store city name
            city_code: selectedCityCode // Store city code (if needed)
        }));
    };

    const handleChange = (e) => {
        const value = e.target.value;
        setData({
          ...data,
          [e.target.name]: value
        });
      };

    const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { account: {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        password: data.password,
        address: data.address,
        country:data.country,
        state: data.state,
        city: data.city

         }
       
    };
    axios.post("http://localhost:3000/user/sign_up", userData).then((response) => {
        console.log(response.status, response.data.token);
        navigate('/login')
    });
    };

  return (
    <div class="main">
        <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email"  name="email" value={data.email} onChange={handleChange} placeholder="Enter email" />
            </Form.Group>

            <Form.Group as={Col} controlId="formGridPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" name="password" value={data.password} onChange={handleChange} placeholder="Password" />
            </Form.Group>
        </Row>
        
            <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridEmail">
                <Form.Label>First Name</Form.Label>
                <Form.Control name="first_name" value={data.first_name} onChange={handleChange} placeholder="Enter email" />
                </Form.Group>

                <Form.Group as={Col} controlId="formGridPassword">
                <Form.Label>Last Name</Form.Label>
                <Form.Control name="last_name" value={data.last_name} onChange={handleChange} />
                </Form.Group>
            </Row>

            <Form.Group className="mb-3" controlId="formGridAddress1">
                <Form.Label>Address</Form.Label>
                <Form.Control name="address" value={data.address} onChange={handleChange} placeholder="1234 Main St" />
            </Form.Group>

            <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridCountry">
                    <Form.Label>Country</Form.Label>
                    <Form.Select defaultValue="" name="country"  onChange={(e) => selectState(e.target.value)}>
                    <option>Choose...</option>
                    {country.map(([key, value], index) => (
                        <option key={index} value={key}>
                        {value}
                        </option>
                    ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Col} controlId="formGridState">
                    <Form.Label>State</Form.Label>
                    <Form.Select defaultValue="" name="state" onChange={(e) => selectCity(e.target.value)}>
                        <option>Choose...</option>
                        {state.map(([key, value], index) => (
                                <option key={index} value={key}>
                                {value}
                                </option>
                            ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Col} controlId="formGridZip">
                <Form.Label>City</Form.Label>
                <Form.Select defaultValue="" name="city"  onChange={handleCityChange}>
                        <option>Choose...</option>
                        {city.map(([key, value], index) => (
                                <option key={index} value={key}>
                                {value}
                                </option>
                            ))}
                    </Form.Select>
                </Form.Group>
            </Row>

        <Button variant="primary" type="submit">
            Submit
        </Button>
        </Form>
    </div>
  );
}

export default SignUpPage;