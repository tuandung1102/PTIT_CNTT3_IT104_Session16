import React, { Component } from 'react'

export default class Bai6 extends Component {
  state = {
    isDarkMode: false
  }

  toggleTheme = () => {
    this.setState(prevState => ({
      isDarkMode: !prevState.isDarkMode
    }))
  }

  render() {
    const { isDarkMode } = this.state
    const themeStyle = {
      backgroundColor: isDarkMode ? '#333' : '#fff',
      color: isDarkMode ? '#fff' : '#000',
      padding: '20px',
      minHeight: '100vh',
      transition: 'all 0.3s'
    }

    return (
      <div style={themeStyle}>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
        <p>{isDarkMode ? '🌙 Chế độ Tối đang bật' : '☀️ Chế độ Sáng đang bật'}</p>
      </div>
    )
  }
}