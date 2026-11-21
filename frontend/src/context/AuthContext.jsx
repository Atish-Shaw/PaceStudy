import { createContext,useState,useEffect } from "react";
import { getMe,
  login as loginService,
  logOut as logoutService,
 } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({children}){
    const[user,setUser] = useState(null);
    const[loading, setLoading]= useState(true);

    useEffect(()=>{
        getMe()
            .then((data)=> setUser(data))
            .catch(()=>{})
            .finally(()=>{setLoading(false)});
    },[]);

    async function login(email,password) {
        const data = await loginService(email,password);
        setUser(data);
        return data;
    }

    async function logout() {
        await logoutService();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{user,loading,login,logout}}>
            {children}
        </AuthContext.Provider>
    );
}