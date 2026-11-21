import {api} from "./api";

export const getMe = ()=> api("/auth/me");

export const login = (email,password)=> api("/auth/login",{
    method:"POST",
    body:JSON.stringify({email,password}),
});

export const register =(username,email,password)=> api("/auth/register",{
    method:"POST",
    body:JSON.stringify({username,email,password}),
});

export const logOut = ()=> api("/auth/logout",{method:"POST"});