import React, { useState } from "react";
import "./Registration.css";

const Registration = () => {
  // changed status to boolean 'true' initially so the button is disabled by default
  const [status, setStatus] = useState(true); 
  const [username, setUsername] = useState("");

  const btnsubmitclick = () => {
    alert("Hii i am button");
  };

  const btnresetclick = () => {
    setUsername("");
    setStatus(true); // Reset status to disabled
    alert("Your data resetted");
  };

  const validateusername = (name) => {
    // Logic: If name is 8 chars or longer, ENABLE button (status = false)
    // Otherwise, DISABLE button (status = true)
    
    if (name.length >= 8) {
      setStatus(false); // Button Enabled
    } else {
      setStatus(true);  // Button Disabled
    }
  };

  const handleInputChange = (e) => {
      const val = e.target.value;
      setUsername(val);
      validateusername(val);
  };

  return (
    <div>
      <table border="2">
        <tbody>
          <tr>
            <td>
              <h2><b>Registration</b></h2>
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={handleInputChange}
              />
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="password"
                placeholder="Enter your password"
              />
            </td>
          </tr>
          <tr>
            <td>
              <input
                type="password"
                placeholder="Re-type your password"
              />
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="email"
                placeholder="Enter your email id"
              />
            </td>
          </tr>

          <tr>
            <td>
              {/* If status is true, disabled is true */}
              <button
                disabled={status} 
                onClick={btnsubmitclick}
              >
                Submit
              </button>
              &nbsp;
              <button onClick={btnresetclick}>Reset</button>
            </td>
          </tr>

          <tr>
            <td>
              {/* Displaying text status for debugging */}
              <h5>
                Name: {username} <br/> 
                
              </h5>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Registration;