import React, { useState } from 'react';
import { Container, Header, Menu, Dropdown } from 'semantic-ui-react';
import statesInIndia from './statesInIndia';

function BusinessDashboard() {
  const [activeMenu, setActiveMenu] = useState('add');
  const [fromState, setFromState] = useState('');
  const [toState, setToState] = useState('');
  const [PagfromState, PagsetFromState] = useState('');
  const [PagtoState, PagsetToState] = useState('');
  const [transportFormData, setTransportFormData] = useState({
    transportType: '',
    transportName: '',
    from: '',
    to: '',
    travelTime: '',
    totalPassengers: '',
    status: '',
  });
  const [packageFormData, setPackageFormData] = useState({
    packageName: '',
    startDate: '',
    endDate: '',
    transports: {
      bus: false,
      train: false,
      airplane: false,
    },
    numberOfDays: 0,
    from: '',
    to: '',
    amount: '',
    images: [],
  });

  const handleTransportInputChange = (e) => {
    const { name, value } = e.target;
    setTransportFormData({ ...transportFormData, [name]: value });
  };

  const handlePackageInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setPackageFormData({
        ...packageFormData,
        transports: { ...packageFormData.transports, [name]: checked },
      });
    } else {
      setPackageFormData({ ...packageFormData, [name]: value });
    }

    // Update number of days based on start and end date
    if (name === 'startDate' || name === 'endDate') {
      const startDate = new Date(name === 'startDate' ? value : packageFormData.startDate);
      const endDate = new Date(name === 'endDate' ? value : packageFormData.endDate);
      if (endDate >= startDate) {
        const numberOfDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1; // Include start day
        setPackageFormData((prevData) => ({ ...prevData, numberOfDays }));
      } else {
        setPackageFormData((prevData) => ({ ...prevData, numberOfDays: 0 }));
      }
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const imagesArray = files.map(file => URL.createObjectURL(file));
    setPackageFormData({ ...packageFormData, images: [...packageFormData.images, ...imagesArray] });
  };

  const handleImageRemove = (image) => {
    const updatedImages = packageFormData.images.filter(img => img !== image);
    setPackageFormData({ ...packageFormData, images: updatedImages });
  };

  const handleTransportSubmit = (e) => {
    e.preventDefault();
    // Handle transport submission (e.g., send data to server)
    console.log('Transport Data:', transportFormData);
  };

  const handlePackageSubmit = (e) => {
    e.preventDefault();
    // Handle package submission (e.g., send data to server)
    console.log('Package Data:', packageFormData);
  };

  const renderAddTransportForm = () => (
    <div className="ui segment">
      <h2 className="ui header">Add Transport</h2>
      <form className="ui form" onSubmit={handleTransportSubmit}>
        {/* Add form fields for transport */}
        <div className="field">
          <label>Transport Type:</label>
          {/* <input
            type="text"
            name="transportType"
            placeholder="Type of transport"
            value={transportFormData.transportType}
            onChange={handleTransportInputChange}
          /> */}
          <select
            className="ui dropdown"
            name="transportType"
            value={transportFormData.transportType}
            onChange={handleTransportInputChange}
            required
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
            placeholder="Transport name"
            value={transportFormData.transportName}
            onChange={handleTransportInputChange}
            required
          />
        </div>
        <div className="field">
          <label>From:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia}
            value={fromState}
            onChange={(e, { value }) => setFromState(value)}
            required
          />
        </div>
        <div className="field">
          <label>To:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia}
            value={toState}
            onChange={(e, { value }) => setToState(value)}
            required
          />
        </div>
        <div className="field">
          <label>Travel Time:</label>
          <input
            type="text"
            name="travelTime"
            placeholder="Travel time"
            value={transportFormData.travelTime}
            onChange={handleTransportInputChange}
            required
          />
        </div>
        <div className="field">
          <label>Total Passengers:</label>
          <input
            type="number"
            name="totalPassengers"
            placeholder="Total passengers"
            value={transportFormData.totalPassengers}
            onChange={handleTransportInputChange}
            required
          />
        </div>
        <div className="field">
          <label>Status:</label>
          <input
            type="text"
            name="status"
            placeholder="Status"
            value={transportFormData.status}
            onChange={handleTransportInputChange}
            required
          />
        </div>
        <button className="ui primary button" type="submit">
          Add Transport
        </button>
      </form>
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
          <label>Transports:</label>
          <div>
            <div className="ui checkbox" style={{ marginRight: '10px'}}>
              <input
                type="checkbox"
                name="bus"
                checked={packageFormData.transports.bus}
                onChange={handlePackageInputChange}
              />
              <label>Bus</label>
            </div>
            <div className="ui checkbox" style={{ marginRight: '10px'}}>
              <input
                type="checkbox"
                name="train"
                checked={packageFormData.transports.train}
                onChange={handlePackageInputChange}
              />
              <label>Train</label>
            </div>
            <div className="ui checkbox">
              <input
                type="checkbox"
                name="airplane"
                checked={packageFormData.transports.airplane}
                onChange={handlePackageInputChange}
              />
              <label>Airplane</label>
            </div>
          </div>
        </div>
        <div className="field">
          <label>Number of Days:</label>
          <input
            type="number"
            name="numberOfDays"
            value={packageFormData.numberOfDays}
            readOnly
          />
        </div>
        <div className="field">
          <label>From:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia}
            value={PagfromState}
            onChange={(e, { value }) => PagsetFromState(value)}
            required
          />
        </div>
        <div className="field">
          <label>To:</label>
          <Dropdown
            placeholder="Select state"
            search
            selection
            options={statesInIndia}
            value={PagtoState}
            onChange={(e, { value }) => PagsetToState(value)}
            required
          />
        </div>
        <div className="field">
          <label>Amount:</label>
          <input
            type="number"
            name="amount"
            placeholder="Enter package amount"
            value={packageFormData.amount}
            onChange={handlePackageInputChange}
            required
          />
        </div>
        <div className="field">
          <label>Images:</label>
          <input
            type="file"
            multiple
            onChange={handleImageChange}
          />
          <div className="image-previews" style={{ display: 'flex', marginTop: '10px' }}>
            {packageFormData.images.map((image, index) => (
              <div key={index} style={{ position: 'relative', marginRight: '10px' }}>
                <img src={image} alt={`preview ${index}`} style={{ width: '100px', height: '100px' }} />
                <button
                  style={{
                    position: 'absolute',
                    top: '0',
                    right: '0',
                    background: 'red',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  onClick={() => handleImageRemove(image)}
                >
                  X
                </button>
              </div>
            ))}
          </div>
        </div>
        <button className="ui primary button" type="submit">
          Add Package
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
            <th>Transport Type</th>
            <th>Transport Name</th>
            <th>From</th>
            <th>To</th>
            <th>Travel Time</th>
            <th>Total Passengers</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {/* Sample data for demonstration, replace with real data */}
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

  const renderContent = () => {
    switch (activeMenu) {
      case 'add':
        return (
          <>
            {renderAddTransportForm()}
            {renderAddPackageForm()}
          </>
        );
      case 'view':
        return renderViewTransports();
      default:
        return null;
    }
  };

  return (
    <Container>
      <Header as='h1'>Business Dashboard</Header>
      <Menu>
        <Menu.Item
          name='add'
          active={activeMenu === 'add'}
          onClick={() => setActiveMenu('add')}
        >
          Add Transport/Package
        </Menu.Item>
        <Menu.Item
          name='view'
          active={activeMenu === 'view'}
          onClick={() => setActiveMenu('view')}
        >
          View Transports
        </Menu.Item>
      </Menu>
      {renderContent()}
    </Container>
  );
}

export default BusinessDashboard;
