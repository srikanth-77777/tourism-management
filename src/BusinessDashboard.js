import React, { useState } from 'react';
import { useParams} from 'react-router-dom';
import { Dropdown, Container, Grid, Header, Button, Modal, Input, Image, MenuItem, Menu } from 'semantic-ui-react';
// import axios from 'axios';
import statesInIndia from './statesInIndia';

function BusinessDashboard() {
  const { id } = useParams();
  console.log(id)
  const [activeMenu, setActiveMenu] = useState('add');
  const [fromState, setFromState] = useState('');
  const [toState, setToState] = useState('');
  const [packagefromState, packagesetFromState] = useState('');
  const [packagetoState, packagesetToState] = useState('');
  const [formData, setFormData] = useState({
    transportType: '',
    transportName: '',
    from: '',
    to: '',
    startTime: '',
    endTime: '',
    totalPassengers: '',
    amount: '',
    repeatTrip: false,
    repeatEnd: 'noEnd',
    lastDate: '',
  });
  const [packageFormData, setPackageFormData] = useState({
    packageName: '',
    from: '',
    to: '',
    startDate: '',
    endDate: '',
    transports: { bus: false, train: false, airplane: false },
    numberOfDays: '',
    amount: '',
    images: []
  });

  // Handle form field changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handlePackageInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name in packageFormData.transports) {
      setPackageFormData({
        ...packageFormData,
        transports: {
          ...packageFormData.transports,
          [name]: checked,
        },
      });
    } else {
      setPackageFormData({
        ...packageFormData,
        [name]: type === 'checkbox' ? checked : value,
      });
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setPackageFormData({
      ...packageFormData,
      images: [...packageFormData.images, ...imageUrls],
    });
  };

  const handleImageRemove = (image) => {
    setPackageFormData({
      ...packageFormData,
      images: packageFormData.images.filter((img) => img !== image),
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      formData.from = fromState;
      formData.to = toState;
      formData.businessID = id;
      console.log(formData);
      alert('Transport details added successfully.');
  
      // Send POST request
      const response = await fetch('http://localhost:8080/saveTransport', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Ensure content type is set to JSON
        },
        body: JSON.stringify(formData), // Send the form data as JSON
      });
  
      // Check if the response was successful
      if (response.ok) {
        console.log('Transport details added successfully.');
      } else {
        console.error('Failed to add transport details:', response.status);
        alert('Failed to add transport details.');
      }
  
      // Clear the form data
      setFormData({
        transportType: '',
        transportName: '',
        from: '',
        to: '',
        startTime: '',
        endTime: '',
        totalPassengers: '',
        amount: '',
        repeatTrip: false,
        repeatEnd: 'noEnd',
        lastDate: '',
      });
  
      // Clear dropdown states
      setFromState('');
      setToState('');
    } catch (error) {
      console.error('Error adding transport details:', error);
      alert('Failed to add transport details.');
    }
  };
  

  const handlePackageSubmit = (e) => {
    e.preventDefault();
    packageFormData.from = packagefromState
    packageFormData.to = packagetoState
    console.log(packageFormData);
    alert('Package details added successfully.');

    // Clear the package form data
    setPackageFormData({
      packageName: '',
      from: '',
      to: '',
      startDate: '',
      endDate: '',
      transports: { bus: false, train: false, airplane: false },
      numberOfDays: '',
      amount: '',
      images: [],
    });

    // Clear dropdown states
    packagesetFromState('');
    packagesetToState('');
  };
  const renderAddTransportForm = () => (
    <div className="ui segment">
      <h2 className="ui header">Add Transport Details</h2>
      <form className="ui form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Type of Transport:</label>
          <select
            className="ui dropdown"
            name="transportType"
            value={formData.transportType}
            onChange={handleInputChange}
          >
            <option value="">Select transport type</option>
            <option value="bus">Bus</option>
            <option value="train">Train</option>
            <option value="airplane">Airplane</option>
          </select>
        </div>
        <div className="field">
          <label>Transport Name:</label>
          <input
            type="text"
            name="transportName"
            placeholder="Enter transport name"
            value={formData.transportName}
            onChange={handleInputChange}
          />
        </div>
        <div className="field">
          <label>From:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia.filter(item => item.value !== toState)}
            value={fromState}
            onChange={(e, { value }) => setFromState(value)}
          />
        </div>
        <div className="field">
          <label>To:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia.filter(item => item.value !== fromState)}
            value={toState}
            onChange={(e, { value }) =>
              setToState(value)
            }
          />
        </div>
        <div className="field">
          <label>Travel Starts at:</label>
          <input
            type="datetime-local"
            name="startTime"
            value={formData.startTime}
            onChange={handleInputChange}
          />
        </div>
        <div className="field">
          <label>Travel Ends at:</label>
          <input
            type="datetime-local"
            name="endTime"
            value={formData.endTime}
            onChange={handleInputChange}
          />
        </div>
        <div className="field">
          <label>Total Passengers:</label>
          <input
            type="number"
            name="totalPassengers"
            placeholder="Enter number of passengers"
            value={formData.totalPassengers}
            onChange={handleInputChange}
          />
        </div>
        <div className="field">
          <label>Amount:</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleInputChange}
            required
          />
          </div>
        <div className="field">
          <div className="ui checkbox">
            <input
              type="checkbox"
              name="repeatTrip"
              checked={formData.repeatTrip}
              onChange={handleInputChange}
            />
            <label>Repeat Trip</label>
          </div>
        </div>
        {formData.repeatTrip && (
          <div className="field">
            <label>Repeat Until:</label>
            <div className="ui radio checkbox">
              <input
                type="radio"
                name="repeatEnd"
                value="noEnd"
                checked={formData.repeatEnd === 'noEnd'}
                onChange={handleInputChange}
              />
              <label>No End</label>
            </div>
            <div className="ui radio checkbox" style={{ marginLeft: '10px' }}>
              <input
                type="radio"
                name="repeatEnd"
                value="lastDate"
                checked={formData.repeatEnd === 'lastDate'}
                onChange={handleInputChange}
              />
              <label>Last Date</label>
            </div>
          </div>
        )}
        {formData.repeatTrip && formData.repeatEnd === 'lastDate' && (
          <div className="field">
            <label>Last Date for Repeat:</label>
            <input
              type="date"
              name="lastDate"
              value={formData.lastDate}
              onChange={handleInputChange}
            />
          </div>
        )}
        <button className="ui primary button" type="submit">
          Add Transport
        </button>
      </form>
    </div>
  );

  const renderViewTransports = () => (
    <div className="ui segment">
      <h2 className="ui header">View Transports</h2>
      <table className="ui celled table">
        <thead>
          <tr>
            <th>Type of Transport</th>
            <th>Transport Name</th>
            <th>From</th>
            <th>To</th>
            <th>Travel Time</th>
            <th>Total Passengers</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bus</td>
            <td>Greyhound</td>
            <td>New York</td>
            <td>Washington, D.C.</td>
            <td>2024-10-30 10:00 AM</td>
            <td>45</td>
            <td>Booked</td>
          </tr>
          <tr>
            <td>Train</td>
            <td>Amtrak Express</td>
            <td>Los Angeles</td>
            <td>San Francisco</td>
            <td>2024-11-01 3:00 PM</td>
            <td>200</td>
            <td>Available</td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  const renderAddPackageForm = () => (
    <div className="ui segment">
      <h2 className="ui header">Add Package</h2>
      <form className="ui form" onSubmit={handlePackageSubmit}>
        <div className="field">
          <label>Package Name:</label>
          <input
            type="text"
            name="packageName"
            placeholder="Package name"
            value={packageFormData.packageName}
            onChange={handlePackageInputChange}
            required
          />
        </div>
        <div className="field">
          <label>From:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia.filter(item => item.value !== packagetoState)}
            value={packagefromState}
            onChange={(e, { value }) => packagesetFromState(value)}
          />
        </div>
        <div className="field">
          <label>To:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia.filter(item => item.value !== packagefromState)}
            value={packagetoState}
            onChange={(e, { value }) =>
              packagesetToState(value)
            }
          />
        </div>
        <div className="field">
          <label>Start Date:</label>
          <input
            type="date"
            name="startDate"
            value={packageFormData.startDate}
            onChange={handlePackageInputChange}
            required
          />
        </div>
        <div className="field">
          <label>End Date:</label>
          <input
            type="date"
            name="endDate"
            value={packageFormData.endDate}
            onChange={handlePackageInputChange}
            required
          />
        </div>
        <div className="field">
          <label>Number of Days:</label>
          <input
            type="number"
            name="numberOfDays"
            value={packageFormData.numberOfDays}
            onChange={handlePackageInputChange}
            required
          />
        </div>
        <div className="field">
          <label>Amount:</label>
          <input
            type="number"
            name="amount"
            value={packageFormData.amount}
            onChange={handlePackageInputChange}
            required
          />
        </div>
        <div className="field">
          <label>Transports:</label>
          <div className="ui checkbox">
            <input
              type="checkbox"
              name="bus"
              checked={packageFormData.transports.bus}
              onChange={handlePackageInputChange}
            />
            <label>Bus</label>
          </div>
          <div className="ui checkbox" style={{ marginLeft: "10px" }}>
            <input
              type="checkbox"
              name="train"
              checked={packageFormData.transports.train}
              onChange={handlePackageInputChange}
            />
            <label>Train</label>
          </div>
          <div className="ui checkbox" style={{ marginLeft: "10px" }}>
            <input
              type="checkbox"
              name="airplane"
              checked={packageFormData.transports.airplane}
              onChange={handlePackageInputChange}
            />
            <label>Airplane</label>
          </div>
        </div>
        <div className="field">
          <label>Images:</label>
          <input type="file" accept="image/*" multiple onChange={handleImageChange} />
        </div>
        <div className="ui small images">
          {packageFormData.images.map((image, index) => (
            <div key={index} className="ui image">
              <Image src={image} size="small" />
              <Button icon="trash" onClick={() => handleImageRemove(image)} />
            </div>
          ))}
        </div>
        <button className="ui primary button" type="submit">
          Add Package
        </button>
      </form>
    </div>
  );

  return (
    <Container>
      <Header as="h1" textAlign="center">Business Dashboard</Header>
      <Menu pointing secondary>
        <MenuItem name="Add Transport" active={activeMenu === 'add'} onClick={() => setActiveMenu('add')} />
        <MenuItem name="View Transports" active={activeMenu === 'view'} onClick={() => setActiveMenu('view')} />
        <MenuItem name="Add Package" active={activeMenu === 'addPackage'} onClick={() => setActiveMenu('addPackage')} />
      </Menu>
      {activeMenu === 'add' && renderAddTransportForm()}
      {activeMenu === 'view' && renderViewTransports()}
      {activeMenu === 'addPackage' && renderAddPackageForm()}
    </Container>
  );
}

export default BusinessDashboard;
