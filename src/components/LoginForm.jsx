import { use } from "react"
import { useState } from "react"

const LoginForm = () => {
    const[username,setUsername]=useState('')
    const[password,setPassword]=useState('')
    const handleSubmit =(e) => {
        e.preventDefault()
        alert('Username:  $(username),Password $(password):')
        setUsername('')
        setPassword('')
    }
    return(
        <div>
            <h1>
                Login
            </h1>
            <form onSubmit={handleSubmit}>
<div>
    <label htmlFor="username">Username</label>
    <input id="username" type='text' value={username}
    onChange={(e)=>setUsername(e.target.value)}/>
  <label htmlFor="password">Password:</label>
  <input id="password" type='password' value={password}
  onChange={(e) => setPassword(e.target.value)} />
 <button type='submit'>Submit</button>
   </div>
   </form>
   </div>
    );
}
export default LoginForm;