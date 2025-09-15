const getAuthHeaders = () => {
    const token = sessionStorage.getItem("token");
    return {
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
    };
  };
  
  export default getAuthHeaders;