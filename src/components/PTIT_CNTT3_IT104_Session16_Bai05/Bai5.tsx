import React, { Component } from 'react'

export default class Bai5 extends Component {
  state = {
    name: '',
    email: '',
    age: '',
    error: '',
    submitted: false
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value, error: '', submitted: false })
  }

  handleSubmit = (e) => {
    e.preventDefault()
    const { email, age } = this.state
    
    if (!email.includes('@')) {
      this.setState({ error: 'Email không hợp lệ' })
      return
    }
    if (age < 0) {
      this.setState({ error: 'Tuổi không được âm' })
      return
    }
    
    this.setState({ submitted: true })
  }

  handleReset = () => {
    this.setState({
      name: '',
      email: '',
      age: '',
      error: '',
      submitted: false
    })
  }

  render() {
    const { name, email, age, error, submitted } = this.state

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Họ tên: </label>
            <input type="text" name="name" value={name} onChange={this.handleChange} />
          </div>
          <div>
            <label>Email: </label>
            <input type="email" name="email" value={email} onChange={this.handleChange} />
          </div>
          <div>
            <label>Tuổi: </label>
            <input type="number" name="age" value={age} onChange={this.handleChange} />
          </div>
          <button type="submit">Gửi</button>
          <button type="button" onClick={this.handleReset}>Xóa tất cả</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
        {submitted && !error && (
          <div>
            <h3>Thông tin đã gửi:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    )
  }
}