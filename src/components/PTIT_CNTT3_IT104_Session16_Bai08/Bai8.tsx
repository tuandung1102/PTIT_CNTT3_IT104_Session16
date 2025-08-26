import React, { Component } from 'react'
import './Bai8.css'
import { products } from './product.data'

export default class Bai8 extends Component {
  state = {
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),
    isCartOpen: false
  }

  componentDidUpdate() {
    localStorage.setItem('cart', JSON.stringify(this.state.cart))
  }

  addToCart = (product) => {
    const cart = [...this.state.cart]
    const existingProduct = cart.find(item => item.id === product.id)

    if (existingProduct) {
      if (existingProduct.quantity >= product.stock) {
        alert('Số lượng sản phẩm trong kho không đủ')
        return
      }
      existingProduct.quantity += 1
    } else {
      cart.push({ ...product, quantity: 1 })
    }
    this.setState({ cart })
  }

  toggleCart = () => {
    this.setState(prevState => ({ isCartOpen: !prevState.isCartOpen }))
  }

  render() {
    const { cart, isCartOpen } = this.state

    return (
      <div className="shop-container">
        <header className="header">
          <h2>Trang chủ</h2>
          <span>Đánh sán phẩm</span>
          <div className="cart" onClick={this.toggleCart}>🛒 {cart.length}</div>
        </header>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <button onClick={() => this.addToCart(product)}>Thêm vào giỏ hàng</button>
            </div>
          ))}
        </div>
        {isCartOpen && (
          <div className="cart-modal">
            <h3>Giỏ hàng</h3>
            {cart.length === 0 ? (
              <p>Giỏ hàng trống</p>
            ) : (
              <ul>
                {cart.map(item => (
                  <li key={item.id}>
                    {item.name} - {item.price} x {item.quantity}
                  </li>
                ))}
              </ul>
            )}
            <button onClick={this.toggleCart}>Đóng</button>
          </div>
        )}
      </div>
    )
  }
}