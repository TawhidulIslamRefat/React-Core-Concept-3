import React from 'react';
import useInputField from '../../Hooks/useInputField';

const HooksForm = () => {
      const [name,nameOnChange] = useInputField('');
      const [email,emailOnChange] = useInputField('');
      const [password,passwordOnChange] = useInputField('');

    const handleSubmit = (e) => {
       e.preventDefault();
       console.log('submit',name,email,password);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input onChange={nameOnChange} defaultValue={name} type="text" placeholder='Name' />
                <br />
                <input type="email" name="" onChange={emailOnChange} placeholder='Email' />
                <br />
                <input type="password" name="" onChange={passwordOnChange} placeholder='Password' />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HooksForm;