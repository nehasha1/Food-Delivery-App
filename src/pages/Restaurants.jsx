import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, Filter } from 'lucide-react'
import { restaurants, categories } from '../utils/mockData'

const Restaurants = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('rating')

  const filteredRestaurants = restaurants
    .filter(restaurant => 
      restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(restaurant => 
      !selectedCategory || restaurant.cuisine === selectedCategory
    )
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'delivery') return parseInt(a.deliveryTime) - parseInt(b.deliveryTime)
      return a.name.localeCompare(b.name)
    })

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="container">
        <h1 style={{ marginBottom: '2rem', fontSize: '2.5rem', textAlign: 'center' }}>
          All Restaurants
        </h1>

        {/* Search and Filter Bar */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          alignItems: 'center',
          background: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ position: 'relative', flex: '1', minWidth: '300px' }}>
            <Search size={20} style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#666'
            }} />
            <input
              type="text"
              placeholder="Search restaurants or cuisine..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 12px 12px 40px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '1rem',
              minWidth: '150px'
            }}
          >
            <option value="">All Cuisines</option>
            {categories.map(category => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
          >
            <option value="rating">Sort by Rating</option>
            <option value="delivery">Sort by Delivery Time</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        {/* Results Count */}
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''} found
        </p>

        {/* Restaurant Grid */}
        <div className="grid grid-3">
          {filteredRestaurants.map(restaurant => (
            <Link 
              key={restaurant.id} 
              to={`/restaurant/${restaurant.id}`} 
              className="card" 
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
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
              <div>
                <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>
                  {restaurant.name}
                </h3>
                <p style={{ color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  {restaurant.cuisine}
                </p>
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
              </div>
            </Link>
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            <p>No restaurants found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('')
                setSortBy('rating')
              }}
              className="btn-primary"
              style={{ marginTop: '1rem' }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Restaurants
