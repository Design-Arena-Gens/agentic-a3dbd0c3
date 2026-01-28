'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
}

interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  {
    id: 1,
    name: 'Air Jordan 1 Retro High',
    price: 170,
    category: 'Basketball',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23000" width="400" height="400"/%3E%3Cpath fill="%23fff" d="M100 150 Q150 100 200 150 L250 200 Q200 250 150 200 Z"/%3E%3Ctext x="50" y="350" font-size="24" fill="%23fff"%3EAir Jordan 1%3C/text%3E%3C/svg%3E',
    description: 'Classic basketball shoe with iconic design'
  },
  {
    id: 2,
    name: 'Air Max 90',
    price: 130,
    category: 'Lifestyle',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23fff" width="400" height="400"/%3E%3Crect fill="%23000" x="50" y="150" width="300" height="150" rx="20"/%3E%3Ccircle fill="%23e74c3c" cx="120" cy="280" r="30"/%3E%3Ctext x="80" y="350" font-size="24" fill="%23000"%3EAir Max 90%3C/text%3E%3C/svg%3E',
    description: 'Legendary cushioning meets modern style'
  },
  {
    id: 3,
    name: 'React Infinity Run',
    price: 160,
    category: 'Running',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%233498db" width="400" height="400"/%3E%3Cpath fill="%23fff" d="M80 200 L320 200 L300 250 L100 250 Z"/%3E%3Cellipse fill="%23ecf0f1" cx="150" cy="280" rx="60" ry="30"/%3E%3Ctext x="60" y="350" font-size="20" fill="%23fff"%3EReact Infinity%3C/text%3E%3C/svg%3E',
    description: 'Engineered for serious runners'
  },
  {
    id: 4,
    name: 'Blazer Mid 77',
    price: 110,
    category: 'Lifestyle',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23f39c12" width="400" height="400"/%3E%3Cpath fill="%23fff" d="M100 180 L300 180 L280 260 L120 260 Z"/%3E%3Cpath fill="%23000" d="M150 120 Q200 80 250 120"/%3E%3Ctext x="80" y="350" font-size="24" fill="%23fff"%3EBlazer Mid%3C/text%3E%3C/svg%3E',
    description: 'Vintage basketball style'
  },
  {
    id: 5,
    name: 'ZoomX Vaporfly',
    price: 250,
    category: 'Running',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%2327ae60" width="400" height="400"/%3E%3Cpath fill="%23fff" d="M60 200 L340 180 L320 240 L80 260 Z"/%3E%3Cellipse fill="%23f1c40f" cx="280" cy="270" rx="40" ry="20"/%3E%3Ctext x="70" y="350" font-size="20" fill="%23fff"%3EVaporfly%3C/text%3E%3C/svg%3E',
    description: 'Race-day performance technology'
  },
  {
    id: 6,
    name: 'Dunk Low Retro',
    price: 115,
    category: 'Lifestyle',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e74c3c" width="400" height="400"/%3E%3Cpath fill="%23fff" d="M90 170 L310 170 L290 250 L110 250 Z"/%3E%3Crect fill="%23000" x="150" y="190" width="100" height="40"/%3E%3Ctext x="100" y="350" font-size="24" fill="%23fff"%3EDunk Low%3C/text%3E%3C/svg%3E',
    description: 'Classic college colors reimagined'
  },
  {
    id: 7,
    name: 'Air Force 1 07',
    price: 110,
    category: 'Lifestyle',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23fff" width="400" height="400"/%3E%3Crect fill="%23000" x="80" y="160" width="240" height="120" rx="10"/%3E%3Ccircle fill="%23fff" cx="140" cy="290" r="25"/%3E%3Ccircle fill="%23fff" cx="260" cy="290" r="25"/%3E%3Ctext x="90" y="350" font-size="22" fill="%23000"%3EAir Force 1%3C/text%3E%3C/svg%3E',
    description: 'The icon that started it all'
  },
  {
    id: 8,
    name: 'Pegasus 40',
    price: 140,
    category: 'Running',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%239b59b6" width="400" height="400"/%3E%3Cpath fill="%23fff" d="M70 190 L330 190 L310 250 L90 250 Z"/%3E%3Cpath fill="%23f39c12" d="M100 210 L140 210 L130 240 L110 240 Z"/%3E%3Ctext x="90" y="350" font-size="24" fill="%23fff"%3EPegasus 40%3C/text%3E%3C/svg%3E',
    description: 'Responsive cushioning for everyday runs'
  }
]

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [showCart, setShowCart] = useState(false)

  const categories = ['All', 'Basketball', 'Running', 'Lifestyle']

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory)

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    )
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.logo}>NIKE</h1>
          <nav className={styles.nav}>
            <a href="#">New & Featured</a>
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Kids</a>
            <a href="#">Sale</a>
          </nav>
          <button
            className={styles.cartButton}
            onClick={() => setShowCart(!showCart)}
          >
            🛒 Cart ({totalItems})
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h2>Just Do It</h2>
          <p>Discover the latest Nike shoes collection</p>
        </section>

        <div className={styles.categories}>
          {categories.map(category => (
            <button
              key={category}
              className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.products}>
          {filteredProducts.map(product => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.productImage}>
                <img src={product.image} alt={product.name} />
              </div>
              <div className={styles.productInfo}>
                <span className={styles.category}>{product.category}</span>
                <h3>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>
                <div className={styles.productFooter}>
                  <span className={styles.price}>${product.price}</span>
                  <button
                    className={styles.addButton}
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showCart && (
        <div className={styles.cartOverlay} onClick={() => setShowCart(false)}>
          <div className={styles.cartPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.cartHeader}>
              <h2>Shopping Cart</h2>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <div className={styles.emptyCart}>
                <p>Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className={styles.cartItems}>
                  {cart.map(item => (
                    <div key={item.id} className={styles.cartItem}>
                      <img src={item.image} alt={item.name} />
                      <div className={styles.cartItemInfo}>
                        <h4>{item.name}</h4>
                        <p>${item.price}</p>
                        <div className={styles.quantityControls}>
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                      </div>
                      <button
                        className={styles.removeButton}
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className={styles.cartFooter}>
                  <div className={styles.total}>
                    <span>Total:</span>
                    <span className={styles.totalPrice}>${totalPrice.toFixed(2)}</span>
                  </div>
                  <button className={styles.checkoutButton}>
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h4>About Nike</h4>
            <a href="#">News</a>
            <a href="#">Careers</a>
            <a href="#">Investors</a>
          </div>
          <div className={styles.footerSection}>
            <h4>Get Help</h4>
            <a href="#">Order Status</a>
            <a href="#">Delivery</a>
            <a href="#">Returns</a>
          </div>
          <div className={styles.footerSection}>
            <h4>About Nike</h4>
            <a href="#">News</a>
            <a href="#">Careers</a>
            <a href="#">Sustainability</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2024 Nike, Inc. All Rights Reserved</p>
        </div>
      </footer>
    </div>
  )
}
