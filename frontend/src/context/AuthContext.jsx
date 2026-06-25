import { useState } from "react";
import { AuthContext} from "../hooks/AuthHook.js";


export const AuthProvider = ({ children }) => {
    // Read user from localStorage synchronously on initial load
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("userInfo");
        try {
            return storedUser ? JSON.parse(storedUser) : null;
        } catch (err) {
            console.error(err);
            return null;
        }
    });
    const [loading, setLoading] = useState(false);


    //Login function
    const login = async(userName, password) => {
        setLoading(true);
        try{
            const response = await fetch("http://localhost:3000/user/login",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userName,
                    password
                })
            });
            const resData = await response.json();
            if(resData.success){
                setUser(resData.data);
                localStorage.setItem("userInfo", JSON.stringify(resData.data));
                return {success: true};
            }
            else{
                return {success: false, message: resData.message};
            }
        }
        catch(err){
            return {success: false, message: err}
        }
        finally{
            setLoading(false);
        }
    };


    //Register function
    const register = async (userName, email, password) => {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:3000/user/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userName, email, password }),
        });
        const resData = await response.json();

        if (resData.success) {
            setUser(resData.data);
            localStorage.setItem("userInfo", JSON.stringify(resData.data));
            return { success: true };
        } else {
            return { success: false, message: resData.message };
        }
        } catch (err) {
            return { success: false, message: err };
        }
        finally{
            setLoading(false);
        }
    };  

    //Logout Function
    const logout = () => {
        setUser(null);
        localStorage.removeItem("userInfo");
    };

    //Fetch handler for API calls with authentication JWT
    const authFetch = async(url, options = {}) => {
        const headers = {
            "Content-Type": "application/json",
            ...options.headers,
        };

        //Add JWT token if available
        if(user && user.token){
            headers["Authorization"] = `Bearer ${user.token}`;
        }

        return fetch(url, {...options, headers});
    };

    return(
        <AuthContext.Provider value={{user, loading, login, register, logout, authFetch}}>
            {children}
        </AuthContext.Provider>
    )
};

