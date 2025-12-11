import React from 'react';
import './App.css';
import {
  ChevronDown,
  Youtube,
  Share2,
  Home,
  Heart,
  MessageSquarePlus,
  User
} from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="location-container">
          <span className="location-text">Andhra- Telangana</span>
          <ChevronDown size={20} className="location-icon" />
        </div>
      </header>

      {/* Categories */}
      <section className="categories-section">
        <div className="category-item">
          <div className="icon-circle youtube-bg">
            <Youtube color="white" size={28} />
          </div>
          <span className="category-label">Youtubers</span>
        </div>
        <div className="category-item">
          <div className="icon-circle influencers-bg">
            <Share2 color="white" size={24} />
          </div>
          <span className="category-label">Influencers</span>
        </div>
        <div className="category-item">
          <div className="icon-circle expert-bg">
             {/* Background image handles visual */}
          </div>
          <span className="category-label">Dr.Expert</span>
        </div>
        <div className="category-item">
          <div className="icon-circle fitness-bg">
             {/* Background image handles visual */}
          </div>
          <span className="category-label">Fitness</span>
        </div>
      </section>

      {/* Banner */}
      <section className="banner-section">
        <div className="banner-content">
          <h2 className="banner-title-help">Need Help?</h2>
          <h2 className="banner-title-ask">Ask 'AI' Experts</h2>
          <button className="explore-btn">Explore Now</button>
        </div>
      </section>

      {/* Experts Section */}
      <section className="experts-section">
        <h3 className="section-title">Experts</h3>

        <div className="expert-card">
          <div className="expert-image-container">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Expert"
              className="expert-image"
            />
          </div>
          <div className="expert-info">
            <h4 className="expert-name">expert name</h4>
            <p className="expert-profession">expert profession</p>
          </div>
        </div>

        {/* Second card partially visible */}
        <div className="expert-card">
           <div className="expert-image-container">
            <img
              src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Landscape"
              className="expert-image"
            />
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <div className="nav-item active">
          <Home size={24} fill="currentColor" />
          <span className="nav-label">Home</span>
        </div>
        <div className="nav-item">
          <Heart size={24} />
          <span className="nav-label">Wishlist</span>
        </div>
        <div className="nav-item">
          <MessageSquarePlus size={24} />
          <span className="nav-label">AI Agent</span>
        </div>
        <div className="nav-item">
          <User size={24} />
          <span className="nav-label">Profile</span>
        </div>
      </nav>
    </div>
  );
}

export default App;
