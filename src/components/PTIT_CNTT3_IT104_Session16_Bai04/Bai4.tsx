import React, { Component } from 'react'

export default class Bai4 extends Component {
  state = {
    count: 0
  }

  handleClick = () => {
    this.setState(prevState => ({
      count: prevState.count + 1
    }))
  }

  render() {
    return (
      <div>
        <p>Số lần click: {this.state.count}</p>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    )
  }
}