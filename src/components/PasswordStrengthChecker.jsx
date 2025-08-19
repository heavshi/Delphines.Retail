// import React, { useState } from 'react';

// const PasswordStrengthChecker = () => {
//   const [password, setPassword] = useState('');
//   const [strengthLabel, setStrengthLabel] = useState('');
//   const [strengthColor, setStrengthColor] = useState('');

//   // Function to check password strength
//   const checkStrength = (pwd) => {
//     let score = 0;

//     // Scoring rules
//     if (pwd.length > 5) score++;
//     if (/[A-Z]/.test(pwd)) score++;
//     if (/[0-9]/.test(pwd)) score++;
//     if (/[^A-Za-z0-9]/.test(pwd)) score++;

//     // Set label and color based on score
//     if (score <= 1) {
//       setStrengthLabel('Weak');
//       setStrengthColor('red');
//     } else if (score === 2) {
//       setStrengthLabel('Medium');
//       setStrengthColor('orange');
//     } else if (score >= 3) {
//       setStrengthLabel('Strong');
//       setStrengthColor('green');
//     }
//   };

//   // Handle password input change
//   const handleChange = (e) => {
//     const value = e.target.value;
//     setPassword(value);
//     checkStrength(value);
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '0 auto' }}>
//       <h2>Password Strength Checker</h2>
//       <input
//         type="password"
//         placeholder="Enter password"
//         value={password}
//         onChange={handleChange}
//         className="form-control"
//         style={{ padding: '10px', marginBottom: '10px', width: '100%' }}
//       />
//       {password && (
//         <p style={{ color: strengthColor, fontWeight: 'bold' }}>
//           Password Strength: {strengthLabel}
//         </p>
//       )}
//     </div>
//   );
// };

// export default PasswordStrengthChecker;
