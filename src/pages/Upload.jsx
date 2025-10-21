import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Upload as UploadIcon, 
  FileText, 
  X, 
  Cloud, 
  CheckCircle, 
  Shield, 
  Lock, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import './Upload.css';


const UploadPage = ({ setCurrentDocument, agreedToTerms }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  // Reset error when user interacts
  const resetError = () => setError('');

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
    // Reset input to allow uploading same file again
    e.target.value = '';
  };

  const validateFile = (file) => {
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];
    
    const validExtensions = ['.pdf', '.docx', '.doc'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();

    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      throw new Error('File size too large. Please upload files smaller than 50MB.');
    }

    if (!validTypes.includes(file.type) && !validExtensions.includes(fileExtension)) {
      throw new Error('Please upload a PDF or DOCX file.');
    }

    return true;
  };

  const processFile = (file) => {
    try {
      resetError();
      validateFile(file);
      
      setUploadedFile(file);
      setIsProcessing(true);
      
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setTimeout(() => {
            setCurrentDocument(file);
            setIsProcessing(false);
          }, 800);
        }
        setUploadProgress(Math.min(progress, 100));
      }, 150);
    } catch (err) {
      setError(err.message);
      setUploadedFile(null);
      setUploadProgress(0);
      setIsProcessing(false);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setUploadProgress(0);
    setError('');
    setIsProcessing(false);
  };

  const handleAnalyzeClick = () => {
    if (uploadProgress === 100 && uploadedFile) {
      navigate('/analyze');
    }
  };

  if (!agreedToTerms) {
    return (
      <div className="container">
        <div className="terms-required">
          <Shield size={64} />
          <h2>Terms Agreement Required</h2>
          <p>Please agree to our terms and conditions on the homepage before uploading documents.</p>
          <Link to="/" className="btn btn-primary">
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="upload-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="page-header"
        >
          <h1>Upload Legal Document</h1>
          <p>Upload your legal document for AI-powered analysis and insights</p>
        </motion.div>

        <div className="upload-container">
          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="error-message"
            >
              <AlertCircle size={20} />
              <span>{error}</span>
              <button onClick={resetError} className="error-close">
                <X size={16} />
              </button>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="upload-card"
          >
            {!uploadedFile ? (
              <div
                className={`upload-area ${isDragging ? 'dragging' : ''} ${error ? 'error' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-upload').click()}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === 'Enter' && document.getElementById('file-upload').click()}
              >
                <Cloud size={64} className="upload-icon" />
                <div className="upload-text">
                  <h3>Drag & Drop your legal document</h3>
                  <p>Supports PDF, DOCX files (Max: 50MB)</p>
                  <p className="upload-hint">Click or drag files to this area to upload</p>
                </div>
                <input
                  type="file"
                  id="file-upload"
                  onChange={handleFileInput}
                  accept=".pdf,.docx,.doc,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="file-input"
                />
                <label htmlFor="file-upload" className="btn btn-primary" onClick={(e) => e.stopPropagation()}>
                  <UploadIcon size={18} />
                  Choose File
                </label>
              </div>
            ) : (
              <div className="upload-success">
                <div className="success-header">
                  <CheckCircle size={48} className="success-icon" />
                  <h3>Document Uploaded Successfully!</h3>
                </div>
                
                <div className="file-info">
                  <FileText size={24} />
                  <div className="file-details">
                    <h4>{uploadedFile.name}</h4>
                    <p>{(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB • {uploadedFile.type}</p>
                  </div>
                  {!isProcessing && (
                    <button onClick={removeFile} className="remove-btn" title="Remove file">
                      <X size={20} />
                    </button>
                  )}
                </div>

                <div className="progress-section">
                  <div className="progress-bar">
                    <div 
                      className={`progress-fill ${uploadProgress === 100 ? 'complete' : ''}`} 
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <div className="progress-info">
                    <span className="progress-text">
                      {uploadProgress === 100 ? 'Processing complete!' : `${Math.round(uploadProgress)}% processed`}
                    </span>
                    {isProcessing && (
                      <span className="processing-text">Analyzing document...</span>
                    )}
                  </div>
                </div>

                {uploadProgress === 100 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="analysis-actions"
                  >
                    <button 
                      onClick={handleAnalyzeClick}
                      className="btn btn-primary btn-large"
                      disabled={isProcessing}
                    >
                      Start Analysis
                      <ArrowRight size={20} />
                    </button>
                    <button 
                      onClick={removeFile}
                      className="btn btn-secondary"
                    >
                      Upload Different File
                    </button>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>

          {/* Supported Types */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="supported-types"
          >
            <h4>Supported Document Types</h4>
            <div className="types-grid">
              {[
                'Rental Agreements',
                'Employment Contracts',
                'NDAs',
                'Legal Notices',
                'Case Files',
                'Compliance Docs'
              ].map((type, index) => (
                <div key={index} className="type-card">
                  <FileText size={20} />
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Security Assurance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="security-assurance"
          >
            <div className="security-item">
              <Lock size={20} />
              <span>Bank-level encryption</span>
            </div>
            <div className="security-item">
              <Shield size={20} />
              <span>Strict confidentiality</span>
            </div>
            <div className="security-item">
              <Cloud size={20} />
              <span>Secure cloud processing</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;``