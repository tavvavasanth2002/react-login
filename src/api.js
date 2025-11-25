import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:4300"
})
export var login=(obj)=>api.post("/users/login",obj)
export var register=(obj)=>api.post("/users/register",obj)