import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function useAuthCheck(shouldRedirect = true) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();
    const token = sessionStorage.getItem("token");
    const expiry = sessionStorage.getItem("expiry"); 

    useEffect(() => {
        if (!token || !expiry || Date.now() > expiry * 1000) {
            if (shouldRedirect) {
                navigate("/login");
            } else {
                setIsAuthenticated(false);
            }
        } else {
            setIsAuthenticated(true);
        }
    }, [navigate, shouldRedirect]);

    return isAuthenticated;
}

