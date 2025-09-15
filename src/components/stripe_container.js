import React, { useEffect, useState } from "react"
import { Elements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import PaymentForm from "./payment_form"
import { Container } from "react-bootstrap"
import getAuthHeaders from "./utils/getAuthHeaders"
import axios from "axios"
import { useLocation } from "react-router"

const PUBLIC_KEY = "pk_test_51PdUnOB6Mc8I7StJWvc0vszA6JDKTKHKKqJECYwo7nBVrexKtRnoPRx7gtFj7jr6BYtfJWywRAggQl6UdXRxkrV500AHowEeZ7"
const stripeTestPromise = loadStripe(PUBLIC_KEY)

function StripeContainer({ name, address, email, totalPrice }) {
    const location = useLocation()
    const amount = location.state.amount 
	const [clientSecret, setClientSecret] = useState("")
	useEffect(() => {
        const createPaymentIntent = async () => {
            try {
                const response = await axios.post(
                    "http://localhost:3000/create_payment_intent",
                    { amount: parseInt(`${amount}00`) },
                    { headers: getAuthHeaders() }
                )
                setClientSecret(response.data.client_secret)
            } catch (error) {
                console.error("Error creating payment intent:", error)
            }
        }
    
        createPaymentIntent()
    }, [])

	const appearance = {
		theme: "stripe",
	}
	const options = {
		clientSecret,
		appearance,
	}
	return (
		<Container style={{ marginTop: "75px" }}>
			<div className="App">
				{clientSecret && (
					<Elements options={options} stripe={stripeTestPromise}>
						<PaymentForm />
					</Elements>
				)}
			</div>
		</Container>
	)
}

export default StripeContainer