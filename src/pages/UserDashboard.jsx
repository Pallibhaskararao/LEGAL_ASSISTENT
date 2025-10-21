import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, FileText, BarChart3, Bell, Settings, LogOut,
  Upload, Download, Trash2, Eye, Search, Filter,
  Shield, AlertTriangle, CheckCircle, Clock,
  PieChart, TrendingUp, HelpCircle, Mail,
  Edit3, Key, UserX
} from 'lucide-react';
import './UserDashboard.css';

const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [documents, setDocuments] = useState([]);
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate loading user data
    const userData = JSON.parse(localStorage.getItem('currentUser'));
    setUser(userData);

    // Mock documents data
    const mockDocuments = [
      {
        id: 1,
        name: 'Rental Agreement.pdf',
        size: '2.4 MB',
        uploadDate: '2024-01-15',
        type: 'rental',
        status: 'analyzed',
        summary: '12-month rental agreement with standard clauses',
        riskLevel: 'medium',
        analysis: {
          clauses: 15,
          risks: 3,
          entities: 8
        }
      },
      {
        id: 2,
        name: 'Employment Contract.docx',
        size: '1.8 MB',
        uploadDate: '2024-01-14',
        type: 'employment',
        status: 'analyzed',
        summary: 'Full-time employment contract with benefits',
        riskLevel: 'low',
        analysis: {
          clauses: 12,
          risks: 1,
          entities: 6
        }
      },
      {
        id: 3,
        name: 'NDA Agreement.pdf',
        size: '1.2 MB',
        uploadDate: '2024-01-13',
        type: 'nda',
        status: 'processing',
        summary: 'Non-disclosure agreement',
        riskLevel: 'low',
        analysis: {
          clauses: 8,
          risks: 0,
          entities: 4
        }
      }
    ];

    // Mock notifications
    const mockNotifications = [
      {
        id: 1,
        type: 'success',
        message: 'Document analysis completed',
        time: '2 hours ago',
        read: false
      },
      {
        id: 2,
        type: 'warning',
        message: 'High risk detected in Rental Agreement',
        time: '1 day ago',
        read: true
      },
      {
        id: 3,
        type: 'info',
        message: 'New legal updates available',
        time: '2 days ago',
        read: true
      }
    ];

    setDocuments(mockDocuments);
    setNotifications(mockNotifications);
  }, []);

  // Filter documents based on search and filter
  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || doc.type === filterType;
    return matchesSearch && matchesFilter;
  });

  // Stats calculation
  const stats = {
    totalDocuments: documents.length,
    analyzedDocuments: documents.filter(doc => doc.status === 'analyzed').length,
    highRiskDocuments: documents.filter(doc => doc.riskLevel === 'high').length,
    totalClauses: documents.reduce((sum, doc) => sum + (doc.analysis?.clauses || 0), 0)
  };

  // Handle document actions
  const handleDeleteDocument = (documentId) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      setDocuments(documents.filter(doc => doc.id !== documentId));
    }
  };

  const handleDownloadDocument = (document) => {
    // Simulate download
    console.log('Downloading:', document.name);
    alert(`Downloading ${document.name}`);
  };

  const handleViewAnalysis = (document) => {
    // Navigate to analysis page or show modal
    console.log('Viewing analysis for:', document.name);
  };

  // Render different sections
  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewSection stats={stats} documents={documents} />;
      case 'documents':
        return (
          <DocumentsSection
            documents={filteredDocuments}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterType={filterType}
            setFilterType={setFilterType}
            onDelete={handleDeleteDocument}
            onDownload={handleDownloadDocument}
            onViewAnalysis={handleViewAnalysis}
          />
        );
      case 'profile':
        return <ProfileSection user={user} />;
      case 'settings':
        return <SettingsSection user={user} />;
      case 'support':
        return <SupportSection />;
      default:
        return <OverviewSection stats={stats} documents={documents} />;
    }
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Sidebar */}
        <DashboardSidebar 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          user={user}
          notifications={notifications}
        />

        {/* Main Content */}
        <div className="dashboard-main">
          <DashboardHeader 
            user={user}
            notifications={notifications}
            activeSection={activeSection}
          />
          
          <div className="dashboard-content">
            {renderSection()}
          </div>
        </div>
      </div>
    </div>
  );
};

// Sidebar Component
const DashboardSidebar = ({ activeSection, setActiveSection, user, notifications }) => {
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'support', label: 'Support', icon: HelpCircle },
  ];

  return (
    <div className="dashboard-sidebar">
      <div className="sidebar-header">
        <div className="user-avatar">
          <User size={32} />
        </div>
        <div className="user-info">
          <h3>{user?.name}</h3>
          <p>{user?.email}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
              {item.id === 'overview' && unreadNotifications > 0 && (
                <span className="notification-badge">{unreadNotifications}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

// Header Component
const DashboardHeader = ({ user, notifications, activeSection }) => {
  const sectionTitles = {
    overview: 'Dashboard Overview',
    documents: 'Document Management',
    profile: 'User Profile',
    settings: 'Account Settings',
    support: 'Help & Support'
  };

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1>{sectionTitles[activeSection]}</h1>
        <p>Welcome back, {user?.name}!</p>
      </div>
      
      <div className="header-right">
        <button className="icon-btn notification-btn">
          <Bell size={20} />
          {notifications.filter(n => !n.read).length > 0 && (
            <span className="notification-dot"></span>
          )}
        </button>
        
        <div className="user-menu">
          <div className="user-avatar small">
            <User size={24} />
          </div>
        </div>
      </div>
    </header>
  );
};

// Overview Section
const OverviewSection = ({ stats, documents }) => {
  return (
    <div className="overview-section">
      {/* Stats Cards */}
      <div className="stats-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="stat-card"
        >
          <div className="stat-icon primary">
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.totalDocuments}</h3>
            <p>Total Documents</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="stat-card"
        >
          <div className="stat-icon success">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.analyzedDocuments}</h3>
            <p>Analyzed</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="stat-card"
        >
          <div className="stat-icon warning">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.highRiskDocuments}</h3>
            <p>High Risk</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card"
        >
          <div className="stat-icon info">
            <PieChart size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.totalClauses}</h3>
            <p>Total Clauses</p>
          </div>
        </motion.div>
      </div>

      {/* Recent Documents */}
      <div className="recent-documents">
        <div className="section-header">
          <h2>Recent Documents</h2>
          <button className="btn btn-primary">
            <Upload size={16} />
            Upload New
          </button>
        </div>

        <div className="documents-grid">
          {documents.slice(0, 4).map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="document-card"
            >
              <div className="doc-header">
                <FileText size={20} className="doc-icon" />
                <div className="doc-info">
                  <h4>{doc.name}</h4>
                  <p>{doc.uploadDate} • {doc.size}</p>
                </div>
                <div className={`status-badge status-${doc.status}`}>
                  {doc.status}
                </div>
              </div>
              
              <p className="doc-summary">{doc.summary}</p>
              
              <div className="doc-actions">
                <button className="btn btn-secondary btn-small">
                  <Eye size={14} />
                  View
                </button>
                <button className="btn btn-secondary btn-small">
                  <Download size={14} />
                  Download
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Documents Section
const DocumentsSection = ({ 
  documents, 
  searchTerm, 
  setSearchTerm, 
  filterType, 
  setFilterType,
  onDelete,
  onDownload,
  onViewAnalysis
}) => {
  return (
    <div className="documents-section">
      <div className="section-header">
        <h2>Document Management</h2>
        <button className="btn btn-primary">
          <Upload size={16} />
          Upload Document
        </button>
      </div>

      {/* Search and Filter */}
      <div className="documents-controls">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-dropdown">
          <Filter size={16} />
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="rental">Rental</option>
            <option value="employment">Employment</option>
            <option value="nda">NDA</option>
          </select>
        </div>
      </div>

      {/* Documents Table */}
      <div className="documents-table">
        {documents.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} />
            <h3>No documents found</h3>
            <p>Upload your first legal document to get started</p>
          </div>
        ) : (
          <div className="table-container">
            {documents.map((doc) => (
              <div key={doc.id} className="table-row">
                <div className="table-cell file-info">
                  <FileText size={20} />
                  <div>
                    <h4>{doc.name}</h4>
                    <p>{doc.size} • {doc.uploadDate}</p>
                  </div>
                </div>
                
                <div className="table-cell">
                  <span className={`type-badge type-${doc.type}`}>
                    {doc.type}
                  </span>
                </div>
                
                <div className="table-cell">
                  <span className={`status-badge status-${doc.status}`}>
                    {doc.status}
                  </span>
                </div>
                
                <div className="table-cell">
                  <span className={`risk-badge risk-${doc.riskLevel}`}>
                    {doc.riskLevel} risk
                  </span>
                </div>
                
                <div className="table-cell actions">
                  <button 
                    className="icon-btn"
                    onClick={() => onViewAnalysis(doc)}
                    title="View Analysis"
                  >
                    <Eye size={16} />
                  </button>
                  <button 
                    className="icon-btn"
                    onClick={() => onDownload(doc)}
                    title="Download"
                  >
                    <Download size={16} />
                  </button>
                  <button 
                    className="icon-btn danger"
                    onClick={() => onDelete(doc.id)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Profile Section
const ProfileSection = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: ''
  });

  const handleSave = () => {
    // Save profile logic
    setIsEditing(false);
    // Update user in context/localStorage
  };

  return (
    <div className="profile-section">
      <div className="profile-header">
        <h2>Profile Information</h2>
        <button 
          className="btn btn-secondary"
          onClick={() => setIsEditing(!isEditing)}
        >
          <Edit3 size={16} />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          <User size={64} />
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              disabled={!isEditing}
              placeholder="+1 (555) 123-4567"
            />
          </div>

          {isEditing && (
            <button className="btn btn-primary" onClick={handleSave}>
              Save Changes
            </button>
          )}
        </div>
      </div>

      <div className="security-section">
        <h3>Security</h3>
        <div className="security-actions">
          <button className="btn btn-secondary">
            <Key size={16} />
            Change Password
          </button>
          <button className="btn btn-secondary danger">
            <UserX size={16} />
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

// Settings Section
const SettingsSection = ({ user }) => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    analysisAlerts: true,
    autoUpload: false,
    darkMode: false
  });

  return (
    <div className="settings-section">
      <h2>Account Settings</h2>
      
      <div className="settings-grid">
        <div className="setting-item">
          <div className="setting-info">
            <h4>Email Notifications</h4>
            <p>Receive email updates about document analysis</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => setSettings({...settings, emailNotifications: e.target.checked})}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <h4>Analysis Alerts</h4>
            <p>Get notified when analysis is completed</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.analysisAlerts}
              onChange={(e) => setSettings({...settings, analysisAlerts: e.target.checked})}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <h4>Auto-upload</h4>
            <p>Automatically upload documents from connected drives</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.autoUpload}
              onChange={(e) => setSettings({...settings, autoUpload: e.target.checked})}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <h4>Dark Mode</h4>
            <p>Switch to dark theme</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(e) => setSettings({...settings, darkMode: e.target.checked})}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>
    </div>
  );
};

// Support Section
const SupportSection = () => {
  return (
    <div className="support-section">
      <h2>Help & Support</h2>
      
      <div className="support-grid">
        <div className="support-card">
          <HelpCircle size={32} />
          <h3>FAQ</h3>
          <p>Find answers to common questions</p>
          <button className="btn btn-secondary">View FAQ</button>
        </div>

        <div className="support-card">
          <Mail size={32} />
          <h3>Contact Support</h3>
          <p>Get help from our support team</p>
          <button className="btn btn-secondary">Contact Us</button>
        </div>

        <div className="support-card">
          <FileText size={32} />
          <h3>Documentation</h3>
          <p>Read our comprehensive guides</p>
          <button className="btn btn-secondary">View Docs</button>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;