import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, Clock, ArrowLeft, Plus, Minus, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { restaurants, menuItems } from '../utils/mockData'

const RestaurantMenu = () => {
  const { id } = useParams()
  const { addToCart, getTotalItems } = useCart()
  const [restaurant, setRestaurant] = useState(null)
  const [menu, setMenu] = useState([])
  const [itemQuantities, setItemQuantities] = useState({})

  useEffect(() => {
    const restaurantData = restaurants.find(r => r.id === parseInt(id))
    const menuData = menuItems[parseInt(id)] || []
    
    setRestaurant(restaurantData)
    setMenu(menuData)
    
    // Initialize quantities to 0
    const initialQuantities = {}
    menuData.forEach(item => {
      initialQuantities[item.id] = 0
    })
    setItemQuantities(initialQuantities)
  }, [id])

  const updateQuantity = (itemId, change) => {
    setItemQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, prev[itemId] + change)
    }))
  }

  const handleAddToCart = (item) => {
    if (itemQuantities[item.id] > 0) {
      for (let i = 0; i < itemQuantities[item.id]; i++) {
        addToCart(item)
      }
      setItemQuantities(prev => ({
        ...prev,
        [item.id]: 0
      }))
    }
  }

  if (!restaurant) {
    return (
      <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Restaurant not found</p>
        <Link to="/restaurants" className="btn-primary">Back to Restaurants</Link>
      </div>
    )
  }

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero Section */}
      <div style={{
        background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${restaurant.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '400px',
        display: 'flex',
        alignItems: 'center',
        position: 'relative'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Back Button */}
          <Link 
            to="/restaurants" 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              marginBottom: '2rem',
              color: 'white',
              textDecoration: 'none',
              background: 'rgba(0,0,0,0.5)',
              padding: '0.75rem 1rem',
              borderRadius: '25px',
              backdropFilter: 'blur(10px)'
            }}
          >
            <ArrowLeft size={20} />
            Back to Restaurants
          </Link>

          {/* Restaurant Info */}
          <div style={{ color: 'white' }}>
            <h1 style={{ 
              fontSize: '3rem', 
              marginBottom: '1rem', 
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
            }}>
              {restaurant.name}
            </h1>
            <p style={{ 
              fontSize: '1.2rem', 
              marginBottom: '2rem', 
              opacity: 0.9,
              maxWidth: '600px'
            }}>
              {restaurant.description}
            </p>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Star size={24} fill="gold" color="gold" />
                <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{restaurant.rating}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={24} />
                <span style={{ fontSize: '1.1rem' }}>{restaurant.deliveryTime}</span>
              </div>
              <span style={{ 
                background: '#ff6b35', 
                color: 'white', 
                padding: '0.5rem 1rem', 
                borderRadius: '25px',
                fontSize: '1rem',
                fontWeight: '500'
              }}>
                {restaurant.cuisine}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '3rem 0' }}>
        {/* Menu Section */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            marginBottom: '1rem', 
            textAlign: 'center',
            color: '#333'
          }}>
            Our Menu
          </h2>
          <p style={{ 
            textAlign: 'center', 
            color: '#666', 
            fontSize: '1.1rem',
            marginBottom: '3rem'
          }}>
            Choose from our delicious selection of dishes
          </p>

          {/* Menu Items Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
            gap: '2rem' 
          }}>
            {menu.map(item => (
              <div key={item.id} style={{
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                position: 'relative'
              }} className="card">
                <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                  <img 
                    src={item.image} 
                    alt={item.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'flex-start',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ 
                        marginBottom: '0.5rem', 
                        fontSize: '1.3rem',
                        color: '#333',
                        fontWeight: '600'
                      }}>
                        {item.name}
                      </h3>
                      <p style={{ 
                        color: '#666', 
                        fontSize: '0.95rem',
                        lineHeight: '1.4',
                        marginBottom: '1rem'
                      }}>
                        {item.description}
                      </p>
                    </div>
                    <span style={{ 
                      fontSize: '1.5rem', 
                      fontWeight: 'bold', 
                      color: '#ff6b35',
                      marginLeft: '1rem'
                    }}>
                      ${item.price}
                    </span>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        style={{
                          background: '#f8f9fa',
                          border: '2px solid #e9ecef',
                          borderRadius: '50%',
                          width: '40px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => {
                          e.target.style.background = '#ff6b35'
                          e.target.style.borderColor = '#ff6b35'
                          e.target.style.color = 'white'
                        }}
                        onMouseOut={(e) => {
                          e.target.style.background = '#f8f9fa'
                          e.target.style.borderColor = '#e9ecef'
                          e.target.style.color = 'inherit'
                        }}
                      >
                        <Minus size={18} />
                      </button>
                      <span style={{ 
                        minWidth: '40px', 
                        textAlign: 'center',
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#333'
                      }}>
                        {itemQuantities[item.id] || 0}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        style={{
                          background: '#ff6b35',
                          color: 'white',
                          border: 'none',
                          borderRadius: '50%',
                          width: '40px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#e55a2b'}
                        onMouseOut={(e) => e.target.style.background = '#ff6b35'}
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={!itemQuantities[item.id]}
                      style={{
                        background: itemQuantities[item.id] ? '#ff6b35' : '#e9ecef',
                        color: itemQuantities[item.id] ? 'white' : '#6c757d',
                        border: 'none',
                        borderRadius: '25px',
                        padding: '0.75rem 1.5rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: itemQuantities[item.id] ? 'pointer' : 'not-allowed',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      {itemQuantities[item.id] ? (
                        <>
                          <ShoppingCart size={18} />
                          Add to Cart
                        </>
                      ) : (
                        'Select Quantity'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {menu.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '4rem 2rem', 
              color: '#666',
              background: 'white',
              borderRadius: '16px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
              <p style={{ fontSize: '1.2rem' }}>No menu items available for this restaurant.</p>
            </div>
          )}
        </div>
      </div>

      {/* Floating Cart Button */}
      {getTotalItems() > 0 && (
        <Link 
          to="/cart" 
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            background: '#ff6b35',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '50px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '1.1rem',
            fontWeight: '600',
            boxShadow: '0 8px 25px rgba(255, 107, 53, 0.4)',
            zIndex: 1000,
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          <ShoppingCart size={24} />
          <span>Cart ({getTotalItems()})</span>
        </Link>
      )}
    </div>
  )
}

export default RestaurantMenu
