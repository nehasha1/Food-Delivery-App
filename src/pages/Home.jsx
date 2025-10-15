import { Link } from 'react-router-dom'
import { Clock, Star, Truck } from 'lucide-react'
import { restaurants, categories } from '../utils/mockData'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
        color: 'white',
        padding: '6rem 2rem 4rem',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            Delicious Food Delivered to Your Door
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
            Order from your favorite restaurants and get it delivered fast
          </p>
          <Link to="/restaurants" className="btn-primary" style={{
            fontSize: '1.1rem',
            padding: '1rem 2rem',
            display: 'inline-block'
          }}>
            Order Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0', background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <Truck size={48} style={{ color: '#ff6b35', marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '1rem' }}>Fast Delivery</h3>
              <p style={{ color: '#666' }}>Get your food delivered in 20-30 minutes</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Star size={48} style={{ color: '#ff6b35', marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '1rem' }}>Quality Food</h3>
              <p style={{ color: '#666' }}>Fresh ingredients from trusted restaurants</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Clock size={48} style={{ color: '#ff6b35', marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '1rem' }}>24/7 Service</h3>
              <p style={{ color: '#666' }}>Order anytime, anywhere - we're always open</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
            Food Categories
          </h2>
          <div className="grid grid-3">
            {categories.map(category => (
              <Link key={category.id} to="/restaurants" className="card" style={{
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                  {category.icon}
                </div>
                <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>{category.name}</h3>
                <p style={{ color: '#666' }}>{category.count} restaurants</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section style={{ padding: '4rem 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
            Featured Restaurants
          </h2>
          <div className="grid grid-3">
            {restaurants.slice(0, 6).map(restaurant => (
              <Link key={restaurant.id} to={`/restaurant/${restaurant.id}`} className="card" style={{
                textDecoration: 'none',
                color: 'inherit'
              }}>
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  style={{ 
                    width: '100%', 
                    height: '200px', 
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                />
                <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>{restaurant.name}</h3>
                <p style={{ color: '#666', marginBottom: '1rem', fontSize: '0.9rem' }}>
                  {restaurant.description}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Star size={16} fill="gold" color="gold" />
                    <span style={{ fontWeight: '500' }}>{restaurant.rating}</span>
                  </div>
                  <span style={{ color: '#666', fontSize: '0.9rem' }}>
                    {restaurant.deliveryTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/restaurants" className="btn-secondary">
              View All Restaurants
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
