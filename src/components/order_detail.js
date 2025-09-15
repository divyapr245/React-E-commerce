import React, { useEffect } from "react"
import { useDispatch } from "react-redux"
import { getCartItems, clearCartItems, clearCart } from "../features/cart/cartSlice"
import getAuthHeaders from "./utils/getAuthHeaders"
import axios from "axios"

export default function OrderDetail() {
  const dispatch = useDispatch()

  useEffect(() => {
    // Get cart items via thunk and then call API
    dispatch(getCartItems())
      .then((res) => {
        const cart = res?.payload || []

        if (cart.length > 0) {
          axios.post(
            "http://localhost:3000/orders",
            { cart, status: "Paid" },
            getAuthHeaders()
          ).then(() => {
            dispatch(clearCart())
            dispatch(clearCartItems())
          }).catch((err) => {
            console.error("Error saving order:", err)
          })
        }
      })
      .catch((err) => {
        console.error("Failed to fetch cart:", err)
      })
  }, [dispatch])

  return (
    <div>
      <h3>Your order is successfully placed</h3>
    </div>
  )
}
