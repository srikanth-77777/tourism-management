import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [businessName, setBusinessName] = useState(''); // State for Business Name
  const [phoneNumber, setPhoneNumber] = useState('');   // State for Phone Number
  const [activeTab, setActiveTab] = useState('personal'); // Track the active tab
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false); // Loading state
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email address is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (isSignUp) {
      if (!name) {
        newErrors.name = 'Full Name is required';
      }
      if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }

      if (activeTab === 'business') {
        if (!businessName) {
          newErrors.businessName = 'Business Name is required';
        }
        if (!phoneNumber) {
          newErrors.phoneNumber = 'Phone Number is required';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
  
    setLoading(true);
  
    const url = `http://localhost:8080${isSignUp ? '/signup' : '/login'}`;
    const payload = {
      email_address: email,
      password,
      ...(isSignUp && { name, confirmPassword }),
      ...(isSignUp && activeTab === 'business' && { businessName, phoneNumber }),
      type: activeTab
    };
  
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
  
      const data = await response.json();
      console.log("data", data);
  
      if (response.ok && data.id) {
        // Redirect based on login type
        if (activeTab === 'business') {
          navigate(`/business-dashboard/${data.id}`);
        } else {
          navigate(`/personal-dashboard/${data.id}`);
        }
      }
      else if(!data.id){
        navigate('/error')
      } 
      else {
        // Use the `message` field from the JSON response for errors
        setErrors({ server: data.message || 'Something went wrong, please try again.' });
      }
    } catch (error) {
      setErrors({ server: 'An unexpected error occurred. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
        body {
        background: linear-gradient(45deg, #d44199, #401d77, #029daf, #02203e, #c80f15, #260609);
        }
        body > .grid {
            height: 100%;
            background-color: #f0f8f8;
        }
        .column {
            max-width: 360px;
        }
        .ui.segment {
            background-color: #20b2aa;
        }
        .ui.primary.fluid.button {
            background-color: black;
            color: white;
        }
        .ui.primary.fluid.button:hover {
            background-color: #66cdaa;
        }
        .ui.middle.aligned.center.aligned.grid {
            margin-top: 10rem;
        }
        .ui.tabular.menu .item {
            cursor: pointer;
            color: white; /* Default font color */
        }
        .ui.tabular.menu .item.active {
            color: white; /* Active tab font color */
            background-color: #20b2aa; /* Active tab background color */
        }
        `} 
      </style>
      <div className="ui middle aligned center aligned grid">
        <div className="column">
          <div className="ui attached tabular menu">
            <a
              className={`item ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              Personal
            </a>
            <a
              className={`item ${activeTab === 'business' ? 'active' : ''}`}
              onClick={() => setActiveTab('business')}
            >
              Business
            </a>
          </div>
          <div className="ui bottom attached segment active tab">
            <form className="ui form" onSubmit={handleSubmit}>
              <div className="ui segment">
                <h1><i className="plane icon"></i></h1>
                <h2 style={{ color: 'black' }}>{isSignUp ? 'Sign Up to GoldRush Travels' : 'Log in to GoldRush Travels'}</h2>
                <div className="ui center aligned basic segment">
                  {errors.server && <div className="ui red message">{errors.server}</div>}
                  <div className="field">
                    <div className="ui left input">
                      <input
                        type="text"
                        name="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    {errors.email && <div className="error">{errors.email}</div>}
                  </div>
                  <div className="field">
                    <div className="ui left input">
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    {errors.password && <div className="error">{errors.password}</div>}
                  </div>
                  {isSignUp && (
                    <>
                      <div className="field">
                        <div className="ui left input">
                          <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                        {errors.name && <div className="error">{errors.name}</div>}
                      </div>
                      <div className="field">
                        <div className="ui left input">
                          <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                          />
                        </div>
                        {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
                      </div>
                      {activeTab === 'business' && (
                        <>
                          <div className="field">
                            <div className="ui left input">
                              <input
                                type="text"
                                name="businessName"
                                placeholder="Business Name"
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                              />
                            </div>
                            {errors.businessName && <div className="error">{errors.businessName}</div>}
                          </div>
                          <div className="field">
                            <div className="ui left input">
                              <input
                                type="text"
                                name="phoneNumber"
                                placeholder="Phone Number"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                              />
                            </div>
                            {errors.phoneNumber && <div className="error">{errors.phoneNumber}</div>}
                          </div>
                        </>
                      )}
                    </>
                  )}
                  <button className="ui primary fluid button" type="submit" disabled={loading}>
                    {loading ? 'Processing...' : isSignUp ? 'Sign Up' : 'Log in'}
                  </button>
                </div>
                <div className="ui divider"></div>
                <a
                  href="#"
                  style={{ color: 'black' }}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsSignUp(!isSignUp);
                  }}
                >
                  {isSignUp ? 'Already have an account? Log In' : 'New here? Sign Up'}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPage;
