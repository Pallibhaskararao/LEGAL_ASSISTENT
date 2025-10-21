import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Star, MapPin, Clock, Award, Search, Filter, 
  Video, MessageCircle, Calendar, Shield, TrendingUp,
  Building, Heart, Scale, Home, Briefcase, UserCheck
} from 'lucide-react';
import './Lawyers.css';

const Lawyers = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedLawyer, setSelectedLawyer] = useState(null);

  const specialties = [
    { id: 'criminal', name: 'Criminal Law', icon: '⚔️', color: 'bg-red-100 text-red-800' },
    { id: 'corporate', name: 'Corporate Law', icon: '🏢', color: 'bg-blue-100 text-blue-800' },
    { id: 'family', name: 'Family Law', icon: '❤️', color: 'bg-pink-100 text-pink-800' },
    { id: 'property', name: 'Property Law', icon: '🏠', color: 'bg-green-100 text-green-800' },
    { id: 'civil', name: 'Civil Law', icon: '⚖️', color: 'bg-purple-100 text-purple-800' },
    { id: 'labor', name: 'Labor Law', icon: '👨‍💼', color: 'bg-orange-100 text-orange-800' }
  ];

  const lawyers = [
    {
      id: 1,
      name: 'Adv. Priya Sharma',
      specialty: 'property',
      experience: 12,
      rating: 4.8,
      reviews: 127,
      location: 'Mumbai',
      responseTime: '2 hours',
      cases: 450,
      fee: 2500,
      availability: 'online',
      languages: ['English', 'Hindi', 'Marathi'],
      verified: true,
      successRate: 92,
      description: 'Specialized in property disputes and real estate transactions with 12+ years of experience.',
      expertise: ['Property Disputes', 'Real Estate', 'Land Acquisition'],
      badge: '🏠 Property Expert'
    },
    {
      id: 2,
      name: 'Adv. Amit Patel',
      specialty: 'corporate',
      experience: 15,
      rating: 4.9,
      reviews: 203,
      location: 'Delhi',
      responseTime: '1 hour',
      cases: 520,
      fee: 3500,
      availability: 'online',
      languages: ['English', 'Hindi'],
      verified: true,
      successRate: 95,
      description: 'Corporate law expert with extensive experience in M&A and business contracts.',
      expertise: ['M&A', 'Contracts', 'Compliance'],
      badge: '🏢 Corporate Specialist'
    },
    {
      id: 3,
      name: 'Adv. Neha Gupta',
      specialty: 'family',
      experience: 8,
      rating: 4.7,
      reviews: 89,
      location: 'Bangalore',
      responseTime: '3 hours',
      cases: 320,
      fee: 1800,
      availability: 'offline',
      languages: ['English', 'Hindi', 'Kannada'],
      verified: true,
      successRate: 88,
      description: 'Compassionate family lawyer specializing in divorce and child custody cases.',
      expertise: ['Divorce', 'Child Custody', 'Alimony'],
      badge: '❤️ Family Law Expert'
    },
    {
      id: 4,
      name: 'Adv. Rajesh Kumar',
      specialty: 'criminal',
      experience: 10,
      rating: 4.6,
      reviews: 156,
      location: 'Chennai',
      responseTime: '4 hours',
      cases: 380,
      fee: 3000,
      availability: 'online',
      languages: ['English', 'Tamil', 'Hindi'],
      verified: true,
      successRate: 85,
      description: 'Criminal defense attorney with strong track record in high-profile cases.',
      expertise: ['Criminal Defense', 'Bail', 'Appeals'],
      badge: '⚔️ Criminal Defense'
    }
  ];

  const aiRecommendations = [
    {
      caseType: 'Contract Dispute',
      recommendedSpecialty: 'corporate',
      riskLevel: 'high',
      message: 'Based on your document analysis, we recommend Corporate Law experts for contract breach issues.'
    },
    {
      caseType: 'Property Agreement',
      recommendedSpecialty: 'property',
      riskLevel: 'medium',
      message: 'Your property document contains complex clauses. Property law specialists can help.'
    }
  ];

  const filteredLawyers = lawyers.filter(lawyer => {
    const matchesSpecialty = selectedSpecialty === 'all' || lawyer.specialty === selectedSpecialty;
    const matchesSearch = lawyer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lawyer.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lawyer.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesExperience = experienceFilter === 'all' || 
                             (experienceFilter === 'junior' && lawyer.experience < 5) ||
                             (experienceFilter === 'mid' && lawyer.experience >= 5 && lawyer.experience < 10) ||
                             (experienceFilter === 'senior' && lawyer.experience >= 10);
    const matchesAvailability = availabilityFilter === 'all' || lawyer.availability === availabilityFilter;
    const matchesPrice = lawyer.fee >= priceRange[0] && lawyer.fee <= priceRange[1];

    return matchesSpecialty && matchesSearch && matchesExperience && matchesAvailability && matchesPrice;
  });

  const getSpecialtyIcon = (specialtyId) => {
    return specialties.find(s => s.id === specialtyId)?.icon || '⚖️';
  };

  const getSpecialtyColor = (specialtyId) => {
    return specialties.find(s => s.id === specialtyId)?.color || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="lawyers-page">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <br>
          </br><br></br><br></br>
          <h1>Verified Legal Experts</h1>
          <p style={{ color: 'green' }}>Connect with experienced lawyers specialized in various legal domains</p>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="ai-recommendations"
        >
          <h3>🤖 AI-Powered Recommendations</h3>
          <div className="recommendations-grid">
            {aiRecommendations.map((rec, index) => (
              <div key={index} className="recommendation-card">
                <div className="recommendation-header">
                  <span className={`risk-badge ${rec.riskLevel}`}>
                    {rec.riskLevel === 'high' ? '🔴 High Risk' : '🟡 Medium Risk'}
                  </span>
                  <span className="case-type">{rec.caseType}</span>
                </div>
                <p>{rec.message}</p>
                <button 
                  className="btn btn-sm btn-outline"
                  onClick={() => setSelectedSpecialty(rec.recommendedSpecialty)}
                >
                  Show {specialties.find(s => s.id === rec.recommendedSpecialty)?.name} Experts
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="filters-section"
        >
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search lawyers, specialties, or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filters-grid">
            <div className="filter-group">
              <label>Specialty</label>
              <select 
                value={selectedSpecialty} 
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                <option value="all">All Specialties</option>
                {specialties.map(spec => (
                  <option key={spec.id} value={spec.id}>
                    {spec.icon} {spec.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Experience</label>
              <select 
                value={experienceFilter} 
                onChange={(e) => setExperienceFilter(e.target.value)}
              >
                <option value="all">All Experience</option>
                <option value="junior">Junior (0-5 years)</option>
                <option value="mid">Mid (5-10 years)</option>
                <option value="senior">Senior (10+ years)</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Availability</label>
              <select 
                value={availabilityFilter} 
                onChange={(e) => setAvailabilityFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="online">🟢 Online</option>
                <option value="offline">🔴 Offline</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Fee Range: ₹{priceRange[0]} - ₹{priceRange[1]}</label>
              <input
                type="range"
                min="0"
                max="5000"
                step="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
              />
            </div>
          </div>

          {/* Specialty Quick Filters */}
          <div className="specialty-filters">
            {specialties.map(spec => (
              <button
                key={spec.id}
                className={`specialty-filter ${selectedSpecialty === spec.id ? 'active' : ''}`}
                onClick={() => setSelectedSpecialty(spec.id)}
              >
                <span className="specialty-icon">{spec.icon}</span>
                {spec.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Lawyers Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lawyers-section"
        >
          <div className="section-header">
            <h2>Available Lawyers ({filteredLawyers.length})</h2>
            <div className="sort-options">
              <span>Sort by:</span>
              <select>
                <option>Rating (High to Low)</option>
                <option>Experience</option>
                <option>Price (Low to High)</option>
                <option>Response Time</option>
              </select>
            </div>
          </div>

          <div className="lawyers-grid">
            <AnimatePresence>
              {filteredLawyers.map((lawyer, index) => (
                <motion.div
                  key={lawyer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="lawyer-card"
                >
                  {/* Header */}
                  <div className="lawyer-header">
                    <div className="lawyer-avatar">
                      <Users size={32} />
                      {lawyer.verified && (
                        <div className="verified-badge" title="Verified Lawyer">
                          <Shield size={12} />
                        </div>
                      )}
                    </div>
                    <div className="lawyer-info">
                      <h3>{lawyer.name}</h3>
                      <div className="specialty-badge">
                        <span className={getSpecialtyColor(lawyer.specialty)}>
                          {getSpecialtyIcon(lawyer.specialty)} {lawyer.badge}
                        </span>
                      </div>
                      <div className={`availability ${lawyer.availability}`}>
                        {lawyer.availability === 'online' ? '🟢 Online' : '🔴 Offline'}
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="lawyer-stats">
                    <div className="stat">
                      <Award size={16} />
                      <span>{lawyer.experience}+ years</span>
                    </div>
                    <div className="stat">
                      <Star size={16} />
                      <span>{lawyer.rating} ({lawyer.reviews} reviews)</span>
                    </div>
                    <div className="stat">
                      <MapPin size={16} />
                      <span>{lawyer.location}</span>
                    </div>
                    <div className="stat">
                      <Clock size={16} />
                      <span>Response: {lawyer.responseTime}</span>
                    </div>
                    <div className="stat">
                      <TrendingUp size={16} />
                      <span>{lawyer.successRate}% Success Rate</span>
                    </div>
                  </div>

                  {/* Expertise */}
                  <div className="expertise-tags">
                    {lawyer.expertise.map((exp, idx) => (
                      <span key={idx} className="expertise-tag">{exp}</span>
                    ))}
                  </div>

                  {/* Languages */}
                  <div className="languages">
                    <strong>Languages: </strong>
                    {lawyer.languages.join(', ')}
                  </div>

                  {/* Fee */}
                  <div className="fee-section">
                    <div className="fee">₹{lawyer.fee}/consultation</div>
                    <div className="cases-handled">{lawyer.cases} cases handled</div>
                  </div>

                  {/* Actions */}
                  <div className="lawyer-actions">
                    <button className="btn btn-primary">
                      <Video size={16} />
                      Book Consultation
                    </button>
                    <button className="btn btn-secondary">
                      <MessageCircle size={16} />
                      Chat
                    </button>
                    <button className="btn btn-outline">
                      <Calendar size={16} />
                      Schedule
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredLawyers.length === 0 && (
            <div className="no-results">
              <Users size={48} />
              <h3>No lawyers found</h3>
              <p>Try adjusting your filters to see more results</p>
            </div>
          )}
        </motion.div>

        {/* AI Chat Assistant */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="ai-assistant"
        >
          <div className="assistant-card">
            <div className="assistant-header">
              <div className="ai-avatar">🤖</div>
              <div>
                <h4>AI Legal Assistant</h4>
                <p>Need help finding the right lawyer?</p>
              </div>
            </div>
            <div className="assistant-questions">
              <button className="question-chip">
                "I need a property dispute lawyer under ₹2000/hr"
              </button>
              <button className="question-chip">
                "Find corporate lawyers available now"
              </button>
              <button className="question-chip">
                "Best rated family lawyers in my city"
              </button>
            </div>
            <button className="btn btn-primary">
              <MessageCircle size={16} />
              Chat with AI Assistant
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Lawyers;