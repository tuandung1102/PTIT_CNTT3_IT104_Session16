import React, { Component } from 'react'

export default class Bai2 extends Component {
  state = {
    isLoggedIn: false
  }

  toggleLogin = () => {
    this.setState(prevState => ({
      isLoggedIn: !prevState.isLoggedIn
    }))
  }

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div>
        <p>{isLoggedIn ? "Xin chào, User!" : "Vui lòng đăng nhập để tiếp tục."}</p>
        <button onClick={this.toggleLogin}>
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    )
  }
}