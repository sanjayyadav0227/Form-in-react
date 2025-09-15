import React, { useState } from 'react'
import './SignIn.css'
const Login = () => {
    const [email,setEmail] = useState("")
    const [pass,setPass] = useState("")

    const hendSubmit = (e) => {
        e.preventDefault()
        const data = JSON.parse(localStorage.getItem("user"));

        if(!data) alert("Not avaiblable Data");
        if(!data.email) alert("Not avaiblable Email");
        if(!data.pass) alert("Not avaiblable password");
        
        if(data.email !== email && data.pass !== pass){
            alert("Both worng");
        }else if(data.email !== email ){
            alert("wrong Email")
        }else if(data.pass !== pass ){
            alert("wrong Password")
        }else{
            alert("success")
        }
    }

  return (
    <div>
        <form action="" onSubmit={hendSubmit}>
            <label htmlFor="">Email : </label>
            <input type="Email" placeholder='Email' value={email}  onChange={(e)=>setEmail(e.target.value)}/>

            <label htmlFor="">Password : </label>
            <input type="password" placeholder='Password' value={pass}  onChange={(e)=>setPass(e.target.value)}/>

            <input type="submit" />
        </form>
    </div>
  )
}

export default Login