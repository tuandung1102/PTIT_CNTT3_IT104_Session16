import React, { Component } from 'react'

export default class Bai1 extends Component {
  render() {
    const subjects = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];
    
    return (
      <div>
        <h2>Danh sách môn học</h2>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </div>
    )
  }
}