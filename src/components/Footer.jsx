import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer style={{
      background: '#333',
      color: 'white',
      padding: '3rem 0 2rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h3 style={{ marginBottom: '1rem', color: '#ff6b35' }}>FoodDelivery</h3>
            <p>Your favorite food, delivered fresh and fast!</p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/" style={{ color: '#ccc' }}>Home</Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/restaurants" style={{ color: '#ccc' }}>Restaurants</Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/cart" style={{ color: '#ccc' }}>Cart</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem' }}>Support</h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{ color: '#ccc' }}>Help Center</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{ color: '#ccc' }}>Contact Us</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{ color: '#ccc' }}>Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid #555',
          paddingTop: '1rem',
          textAlign: 'center',
          color: '#ccc'
        }}>
          <p>&copy; 2024 FoodDelivery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
