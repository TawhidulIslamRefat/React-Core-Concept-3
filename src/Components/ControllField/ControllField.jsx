import { useState } from "react";

const ControllField = () => {
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
     const [password,setPassword] = useState('');
      const [error,setError]=useState('');
    const handleForm=(e)=> {
     e.preventDefault();
     console.log(name,email,password);
     if (password.length < 6) {
            setError('Password must can be 6 charector or longer');
        }else{
            setError("");
        }
    }
    const onChangeNameHandler = e =>{
        setName(e.target.value);
    }
    const onChangeEmailHandler = e =>{
        setEmail(e.target.value);
    }
    const handleOnChange = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);

        if (password.length < 6) {
            setError('Password must can be 6 charector or longer');
        }else{
            setError("");
        }
    }
    return (
        <div>
            <form onSubmit={handleForm}>
                <input type="text" name="name" onChange={onChangeNameHandler} defaultValue={name}  />
                <br />
                <input type="email" name="email" placeholder='Email' onChange={onChangeEmailHandler} defaultValue={email} />
                <br />
                <input type="password" name='password' placeholder='Password' onChange={handleOnChange} defaultValue={password} required/>
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color:"teal"}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControllField;