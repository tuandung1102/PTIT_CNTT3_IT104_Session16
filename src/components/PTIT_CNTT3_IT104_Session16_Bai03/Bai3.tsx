import React, { Component } from 'react'

export default class Bai3 extends Component {
  render() {
    const buttonStyles = {
      padding: '10px 20px',
      margin: '0 5px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '16px',
      color: 'white'
    };

    return (
      <div style={{ backgroundColor: '#333', padding: '10px', display: 'flex', gap: '5px' }}>
        <button style={{ ...buttonStyles, backgroundColor: '#007bff' }}>Primary</button>
        <button style={{ ...buttonStyles, backgroundColor: '#6c757d' }}>Secondary</button>
        <button style={{ ...buttonStyles, backgroundColor: '#28a745' }}>Success</button>
        <button style={{ ...buttonStyles, backgroundColor: '#ffc107' }}>Warning</button>
        <button style={{ ...buttonStyles, backgroundColor: '#dc3545' }}>Danger</button>
        <button style={{ ...buttonStyles, backgroundColor: '#17a2b8' }}>Info</button>
        <button style={{ ...buttonStyles, backgroundColor: '#f8f9fa', color: '#212529' }}>Light</button>
        <button style={{ ...buttonStyles, backgroundColor: '#343a40' }}>Dark</button>
        <button style={{ ...buttonStyles, backgroundColor: '#007bff', color: '#fff', textDecoration: 'underline' }}>Link</button>
      </div>
    )
  }
}