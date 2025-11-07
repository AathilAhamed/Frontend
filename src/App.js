// import logo from './logo.svg';
// import { Box, TextField } from '@mui/material';
// import Button from '@mui/material/Button';
// import './App.css';

// function App() {
//   return (
//     <Box  display="flex" flexDirection="column" gap={2} width="300px" position="absolute" left="40vw" top="10vh"  mt={5} justifyContent="center" alignItems="center" sx={{ border: '2px solid #1976d2', borderRadius: '12px', boxShadow: '4px 4px 10px rgba(88, 119, 231, 0.57)',}} >
//      <h1>Register</h1>
//      <TextField id="outlined-basic" label="Name" variant="outlined" />
//      <TextField id="outlined-basic" label="Email" variant="outlined" />
//      <TextField id="outlined-basic" label="Password" variant="outlined" />
//      <Button variant="contained">Submit</Button>
//      <br></br>
//     </Box>
//   );
// }

// export default App;



import { useState } from 'react';
import { Box, TextField, Button } from '@mui/material';
import './App.css';

function App() {
  // form data state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = async () => {
    // check password match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    try {
      // send POST request to backend
      const res = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await res.json();
      if (res.ok) {
        alert('✅ ' + data.message);
        // reset form after success
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
      } else {
        alert('❌ ' + data.message);
      }
    } catch (error) {
      alert('⚠️ Something went wrong');
      console.error(error);
    }
  };

  return (
    <Box display="flex" flexDirection="column" gap={2} width="300px" position="absolute" left="40vw" top="10vh" mt={5} justifyContent="center" alignItems="center"
      sx={{
        border: '2px solid #1976d2',
        borderRadius: '12px',
        boxShadow: '4px 4px 10px rgba(88, 119, 231, 0.57)',
        padding: '20px'
      }}
    >
      <h1>Register</h1>
      <TextField label="Name" name="name" value={formData.name} onChange={handleChange}/>
      <TextField label="Email" name="email" value={formData.email} onChange={handleChange}/>
      <TextField label="Password" name="password" type="password" value={formData.password} onChange={handleChange}/>
      <TextField label="Confirm Password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange}/>
      <Button variant="contained" onClick={handleSubmit}>Submit</Button>
    </Box>
  );
}

export default App;
