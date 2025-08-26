import React, { Component } from 'react'
import './Bai7.css'

export default class Bai7 extends Component {
  render() {
    const products = [
      { name: 'Điện thoại Samsung Galaxy', price: '20.000.000 đ' },
      { name: 'Điện thoại iPhone14 Promax', price: '20.500.000 đ' },
      { name: 'Điện thoại Samsung Galaxy', price: '21.000.000 đ' },
      { name: 'Điện thoại iPhone11 Promax', price: '21.500.000 đ' },
      { name: 'Điện thoại Samsung Galaxy', price: '22.000.000 đ' },
      { name: 'Điện thoại Samsung Galaxy', price: '22.500.000 đ' },
      { name: 'Điện thoại Oppo A9', price: '23.000.000 đ' },
      { name: 'Điện thoại Oppo V5', price: '23.500.000 đ' },
    ]

    return (
      <div className="shop-container">
        <header className="header">
          <h2>Trang chủ</h2>
          <span>Đánh sán phẩm</span>
          <div className="cart">🛒 5</div>
        </header>
        <div className="product-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <img src={`https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg`} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <button>Thêm vào giỏ hàng</button>
            </div>
          ))}
        </div>
      </div>
    )
  }
}