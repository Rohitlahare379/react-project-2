import { createContext, useContext, useState, useEffect, useRef } from 'react'
import { toast } from 'react-toastify'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  const cartRef = useRef(cart)

  useEffect(() => {
    cartRef.current = cart
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    const existing = cartRef.current.find(item => item.id === product.id)
    const newQty = existing ? existing.quantity + 1 : 1

    const toastId = `cart-${product.id}`
    if (toast.isActive(toastId)) {
      toast.update(toastId, {
        render: `+${newQty} Added to Cart`,
        type: 'success',
        autoClose: 1500,
        className: 'Toastify__toast--success'
      })
    } else {
      toast.success(`+${newQty} Added to Cart`, {
        toastId: toastId,
        autoClose: 1500
      })
    }

    setCart(prev => {
      const exist = prev.find(item => item.id === product.id)
      if (exist) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      } else {
        return [...prev, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ))
  }

  const decreaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ))
  }

  const clearCart = () => {
    setCart([])
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)