import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "./api";

export default function Login(){
    var [userName,setUserName]=useState('')
    var [pwd,setpwd]=useState("")
    var navigate=useNavigate()
    var response;
    var [regName,setRegUserName]=useState('')
    var [password,setpassword]=useState("")
    var [cnfpwd,setcnfpwd]=useState('')
    var [email,setemail]=useState("")
    var checkLogin=async (e)=>{
        e.preventDefault()
        response=await login({"userName":userName,"password":pwd})
        console.log(response)
        if(response.data.message=="login success"){
            alert("login Success")
            navigate("/home")
            
        } 
        else{
            alert(response.data.message)
        }
        
    }
    var checkregister=async (e)=>{
        e.preventDefault()
        if(cnfpwd!=password)
            alert("confirm password and password not match")
        else{
            response=await register({"userName":regName,"password":password,"email":email})
            alert(response.data.message)
        }
    
    }
    return(
        <>
        <div className="conbtanier">
            <div className="row">
                <div className="col-md-4">
                    <form action="" onSubmit={checkLogin}>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Username:</label>
                            <input type="text" className="form-control" onChange={(e)=>setUserName(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Password:</label>
                            <input type="password" className="form-control" onChange={(e)=>setpwd(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <button className="btn btn-lg bg-success text-white" type="submit">Login</button>
                            <button className="btn btn-lg bg-danger text-white" type="reset">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
            <div className="col-md-4">
                    <form action="" onSubmit={checkregister}>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Username:</label>
                            <input type="text" className="form-control" onChange={(e)=>setRegUserName(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Password:</label>
                            <input type="password" className="form-control" onChange={(e)=>setpassword(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Confirm Password:</label>
                            <input type="password" className="form-control" onChange={(e)=>setcnfpwd(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Email:</label>
                            <input type="email" className="form-control" onChange={(e)=>setemail(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <button className="btn btn-lg bg-success text-white" type="submit">Login</button>
                            <button className="btn btn-lg bg-danger text-white" type="reset">Cancel</button>
                        </div>
                    </form>
                </div>
        </div>
        
        </>
    )
}