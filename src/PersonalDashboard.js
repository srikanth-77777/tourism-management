import React, { useState } from 'react';
import { Dropdown, Container, Grid, Header, Modal, Input, Image } from 'semantic-ui-react';
import { Button, ButtonGroup } from 'semantic-ui-react';

import { useParams } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import statesInIndia from './statesInIndia';

function PersonalDashboard() {
  const { id } = useParams();
  console.log(id);

  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [guests, setGuests] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [activeItem, setActiveItem] = useState('airplane');
  const [activeForm, setActiveForm] = useState('airplane');
  const [results, setResults] = useState([]);
  const [bookingData, setBookingData] = useState(null)
  const [searchButtonClicked, setSearchButtonClicked] = useState('');


  const handleFromCityChange = (e, { value }) => setFromCity(value);
  const handleToCityChange = (e, { value }) => setToCity(value);
  const handleDateChange = (date) => setSelectedDate(date);
  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);
  const increment = (setter, value) => setter(prev => prev + value);
  const decrement = (setter, value) => setter(prev => (prev > value ? prev - value : prev));

  const getDateTime = async (dateTimeObj) => {
    const day = String(dateTimeObj.getDate()).padStart(2, '0');
    const month = String(dateTimeObj.getMonth() + 1).padStart(2, '0');
    const year = dateTimeObj.getFullYear();
    const formattedDate = `${day}/${month}/${year}`;

    const hours = String(dateTimeObj.getHours()).padStart(2, '0');
    const minutes = String(dateTimeObj.getMinutes()).padStart(2, '0');
    const formattedTime = `${hours}:${minutes}`;

    return { date: formattedDate, time: formattedTime };
  };

  async function handleSearch(paramType) {
    setSearchButtonClicked(true)
    if (!fromCity && !toCity && !selectedDate && !guests && (!paramType || !activeItem)) {
      return
    }
    console.log("selected",selectedDate)
    console.log("activeItem", activeItem)
    const searchData = {
      fromCity,
      toCity,
      date: selectedDate,
      guests,
      type: paramType || activeItem
    };
    console.log(searchData);

    try {
      const response = await fetch('http://localhost:8080/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(searchData)
      });

      let data = await response.json();

      let images = {
        bus: "https://ik.imagekit.io/wx5dqb8qkk/vehicle/vehicle-1715843479996.jpg",
        train: "https://www.tamilnadutourism.tn.gov.in/img/pages/medium-desktop/take-a-ride-in-the-toy-train-1653978188_8ac904b5bdb228abad78.webp",
        airplane: "https://as1.ftcdn.net/v2/jpg/03/06/22/80/1000_F_306228011_2jldV5x45r0Ou3IiFJNMj3PDJPXKfgEX.jpg"
      };

      if (data.length) {
        await Promise.all(
          data.map(async (item) => {
            item.push(images[item[2]]);
            console.log(item[8])
            let start = await getDateTime(new Date(item[8]));
            let end = await getDateTime(new Date(item[9]));

            item[8] = start["date"];
            item[9] = end["date"];
            item.push(start["time"]);
            item.push(end["time"]);

            return item;
          })
        );
      }
      else {
        data = []
      }
      console.log(data)
      setResults(data);
      setShowResults(true);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };

  const handleItemClick = async (e, { name }) => {
    setActiveItem(name);
    setActiveForm(name);
    console.log("transport", name)
    await handleSearch(name)
  };

  const handleConfirmBooking = async () => {
    if (bookingData) {
      handleBooking(bookingData);
      setModalOpen(false);
    }
  };

  const handleBooking = async (bookingData) => {
    console.log("bookingData", bookingData)
    const bookingObj = {
      transportID: bookingData[1],
      passengerID: id,
      totalPassengers: guests
    };

    console.log(bookingObj);

    try {
      const response = await fetch('http://localhost:8080/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingObj)
      });

      const data = await response.json();
      console.log('Booking successful:', data);
      await handleSearch("")
      alert('Booking successful!');
    } catch (error) {
      console.error('Error making booking:', error);
      alert('Error making booking. Please try again.');
    }
  };

  const dropdownText = `guests: ${guests} | Guests: ${guests}`;

  return (
    <Container style={{ padding: '20px' }}>
      <Header as='h1' textAlign='center'>
        Welcome to Your GoldRush Travel
      </Header>
      <p style={{ textAlign: 'center' }}>
      where every journey sparkles with golden memories!
      </p>

      <ButtonGroup color='white'>
        <Button active={activeItem === 'airplane'} onClick={(e) => handleItemClick(e, { name: 'airplane' })}>
          <i className="plane icon"></i>Airplane
        </Button>
        <Button active={activeItem === 'bus'} onClick={(e) => handleItemClick(e, { name: 'bus' })}>
          <i className="bus icon"></i>Bus
        </Button>
        <Button active={activeItem === 'train'} onClick={(e) => handleItemClick(e, { name: 'train' })}>
          <i className="train icon"></i>Train
        </Button>
        <Button active={activeItem === 'package'} onClick={(e) => handleItemClick(e, { name: 'package' })}>
          <i className="travel icon"></i>Package
        </Button>
      </ButtonGroup>

      <Grid centered columns={2} style={{ marginTop: '20px' }}>
        {activeForm && (
          <>
            <Grid.Column textAlign='center'>
              <Header as='h4' style={{ color: '#888' }}>From State</Header>
              <Dropdown
                placeholder='Select State'
                fluid
                search
                selection
                options={statesInIndia.filter(item => item.value !== toCity)}
                value={fromCity}
                onChange={handleFromCityChange}
                style={{ fontSize: '20px', fontWeight: 'bold', textAlign: 'center' }}
                required
              />
            </Grid.Column>

            <Grid.Column textAlign='center'>
              <Header as='h4' style={{ color: '#888' }}>To State</Header>
              <Dropdown
                placeholder='Select State'
                fluid
                search
                selection
                options={statesInIndia.filter(item => item.value !== fromCity)}
                value={toCity}
                onChange={handleToCityChange}
                style={{ fontSize: '20px', fontWeight: 'bold', textAlign: 'center' }}
                required
              />
            </Grid.Column>
          </>
        )}
      </Grid>

      <Header as='h4' style={{ color: '#888' }}>Departure Date</Header>
      <div style={{ fontSize: '14px', color: '#888', marginTop: '20px' }}>
        <div className="ui calendar">
          <div className="ui input left icon">
            <i className="calendar icon"></i>
            <DatePicker
              selected={selectedDate}
              onChange={handleDateChange}
              placeholderText="Date"
              className="ui input"
              style={{ width: '100%' }}
              required
            />
          </div>
        </div>
      </div>

      <Header as='h4' style={{ color: '#888' }}>Guests</Header>
      <Button onClick={() => decrement(setGuests, 1)}>-</Button>
      <Input
        readOnly
        value={guests}
        style={{ width: '50px', textAlign: 'center' }}
      />
      <Button onClick={() => increment(setGuests, 1)}>+</Button>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <Button primary style={{ padding: '10px 20px' }} onClick={() => {
          handleSearch("")
          }}>
          SEARCH
        </Button>
      </div>
      {
        (!results.length && fromCity && toCity && selectedDate && guests && activeItem && searchButtonClicked) && (
          <>
            <div style={{
              padding: '20px',
              textAlign: 'center',
              fontSize: '50px',
              marginTop: '10%',
            }}>
              ☹️
            </div>
            <div style={{
              padding: '20px',
              textAlign: 'center',
              borderRadius: '5px',
              color: '#555',
              fontSize: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}>
              No results found for the selected transport. Try using another transport option.
            </div>
          </>
        )
      }

      {(showResults && fromCity && toCity && selectedDate && guests && activeItem) && (
        <Grid columns={3} stackable style={{ marginTop: '30px' }}>
          {results.map((result, index) => (
            <Grid.Row key={index}>
              <Grid.Column width={4}>
                <Image src={result[14]} alt="Item" />
              </Grid.Column>
              <Grid.Column width={9}>
                <Header as='h4'>{result[3]}</Header>
                <p><strong>Price:</strong> {result[5]}</p>
                {/* <p><strong>Start Date:</strong> {result[8]}</p> */}
                <p><strong>Start time</strong>: {result[15]}</p>
                {/* <p><strong> End Date:</strong>  {result[9]}</p> */}
                <p><strong> End time:</strong>  {result[16]}</p>
                <p><strong> Available Seats:</strong>  {result[13]}</p>
              </Grid.Column>
              <Grid.Column width={3}>
                <Button primary onClick={() => {
                  setBookingData(result);
                  handleOpenModal();
                }
                }>
                  Book Now
                </Button>
              </Grid.Column>
            </Grid.Row>
          ))}
        </Grid>
      )}

      <Modal open={modalOpen} onClose={handleCloseModal}>
        <Modal.Header>Confirm Your Booking</Modal.Header>
        <Modal.Content>
          <p>Are you sure you want to book this transport?</p>
        </Modal.Content>
        <Modal.Actions>
          <Button onClick={handleCloseModal} negative>Cancel</Button>
          <Button onClick={handleConfirmBooking} positive>Confirm</Button>
        </Modal.Actions>
      </Modal>
    </Container>
  );
}

export default PersonalDashboard;
