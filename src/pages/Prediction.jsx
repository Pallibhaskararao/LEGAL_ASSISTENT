import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, Target, BarChart3, Clock, Shield, 
  AlertTriangle, CheckCircle, XCircle, Download,
  Share2, Calendar, Scale, DollarSign, Search,
  FileText, Zap, ArrowLeft, Edit3, Play
} from 'lucide-react';
import './Prediction.css';

const Prediction = () => {
  const [selectedCase, setSelectedCase] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('prediction');
  const [uploadedDocument, setUploadedDocument] = useState(null);
  const [showWhatIf, setShowWhatIf] = useState(false);
  const [modifiedFactors, setModifiedFactors] = useState({});

  // Sample case studies with enhanced data
  const caseStudies = [
  {
    id: 4,
    title: 'Cheque Bounce under NI Act',
    type: 'Criminal Law',
    confidence: 84,
    prediction: 'Favorable',
    riskLevel: 'Low',
    timeline: '6-9 months',
    estimatedCost: '₹40,000 - ₹80,000',
    summary: 'Complainant produced strong documentary evidence and complied with legal notice requirements under Section 138 of the Negotiable Instruments Act.',
    keyFactors: [
      { factor: 'Proof of Transaction', score: 88, impact: 'positive', weight: 0.35 },
      { factor: 'Legal Notice Compliance', score: 92, impact: 'positive', weight: 0.25 },
      { factor: 'Cheque Evidence', score: 80, impact: 'positive', weight: 0.25 },
      { factor: 'Defense Argument Strength', score: 50, impact: 'neutral', weight: 0.15 }
    ],
    recommendations: [
      'Maintain all original financial documents',
      'Ensure legal notice is served correctly',
      'Consult a criminal law advocate',
      'Prepare for cross-examination effectively'
    ],
    similarCases: [
      { case: 'Ramesh vs. Patel Finance', similarity: 90, outcome: 'Complainant Win', year: 2023 },
      { case: 'State Bank vs. Verma', similarity: 85, outcome: 'Settlement', year: 2022 },
      { case: 'Raj Traders Case', similarity: 80, outcome: 'Complainant Win', year: 2023 }
    ],
    historicalTrends: [
      { year: 2020, favorable: 70, unfavorable: 30 },
      { year: 2021, favorable: 73, unfavorable: 27 },
      { year: 2022, favorable: 78, unfavorable: 22 },
      { year: 2023, favorable: 82, unfavorable: 18 }
    ]
  },
  {
    id: 5,
    title: 'Property Ownership Dispute',
    type: 'Civil Law',
    confidence: 70,
    prediction: 'Unfavorable',
    riskLevel: 'High',
    timeline: '12-18 months',
    estimatedCost: '₹1,50,000 - ₹3,00,000',
    summary: 'Plaintiff lacked sufficient ownership documents while defendant provided registered sale deeds and mutation records supporting ownership claim.',
    keyFactors: [
      { factor: 'Ownership Proof', score: 50, impact: 'negative', weight: 0.4 },
      { factor: 'Supporting Documents', score: 60, impact: 'neutral', weight: 0.25 },
      { factor: 'Legal Precedents', score: 65, impact: 'positive', weight: 0.2 },
      { factor: 'Witness Testimony', score: 45, impact: 'negative', weight: 0.15 }
    ],
    recommendations: [
      'Collect stronger ownership documents',
      'Cross-check registry records',
      'Consider alternate dispute resolution',
      'Seek advice from property litigation experts'
    ],
    similarCases: [
      { case: 'Nair vs. City Estates', similarity: 88, outcome: 'Defendant Win', year: 2023 },
      { case: 'Gupta vs. Housing Corp', similarity: 82, outcome: 'Settlement', year: 2022 },
      { case: 'Rao Family Property Case', similarity: 79, outcome: 'Defendant Win', year: 2023 }
    ],
    historicalTrends: [
      { year: 2020, favorable: 55, unfavorable: 45 },
      { year: 2021, favorable: 58, unfavorable: 42 },
      { year: 2022, favorable: 60, unfavorable: 40 },
      { year: 2023, favorable: 62, unfavorable: 38 }
    ]
  },
  {
    id: 6,
    title: 'Mutual Divorce and Alimony Settlement',
    type: 'Family Law',
    confidence: 88,
    prediction: 'Favorable',
    riskLevel: 'Very Low',
    timeline: '3-6 months',
    estimatedCost: '₹30,000 - ₹70,000',
    summary: 'Both parties agreed mutually on divorce terms, child custody, and alimony under Section 13B of the Hindu Marriage Act.',
    keyFactors: [
      { factor: 'Mutual Consent', score: 95, impact: 'positive', weight: 0.4 },
      { factor: 'Financial Settlement Clarity', score: 85, impact: 'positive', weight: 0.3 },
      { factor: 'Custody Agreement', score: 90, impact: 'positive', weight: 0.2 },
      { factor: 'Court Compliance', score: 80, impact: 'positive', weight: 0.1 }
    ],
    recommendations: [
      'Ensure mutual consent affidavit is signed',
      'Submit income and asset details transparently',
      'Attend both court hearings as scheduled',
      'Consult family court advocate for mediation process'
    ],
    similarCases: [
      { case: 'Anand vs. Priya', similarity: 94, outcome: 'Mutual Divorce', year: 2023 },
      { case: 'Ravi vs. Kavitha', similarity: 88, outcome: 'Mutual Divorce', year: 2022 },
      { case: 'Sinha vs. Meera', similarity: 82, outcome: 'Settlement', year: 2023 }
    ],
    historicalTrends: [
      { year: 2020, favorable: 80, unfavorable: 20 },
      { year: 2021, favorable: 82, unfavorable: 18 },
      { year: 2022, favorable: 85, unfavorable: 15 },
      { year: 2023, favorable: 88, unfavorable: 12 }
    ]
  }
];


  const handleAnalyzeCase = (caseStudy) => {
    setIsAnalyzing(true);
    setSelectedCase(null);
    
    // Simulate analysis delay
    setTimeout(() => {
      setSelectedCase(caseStudy);
      setIsAnalyzing(false);
      setActiveTab('prediction');
    }, 2000);
  };

  const handleDocumentUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedDocument(file);
      // Simulate analysis of uploaded document
      setIsAnalyzing(true);
      setTimeout(() => {
        setSelectedCase(caseStudies[0]); // Default to first case for demo
        setIsAnalyzing(false);
      }, 3000);
    }
  };

  const handleFactorChange = (factorIndex, newScore) => {
    setModifiedFactors(prev => ({
      ...prev,
      [factorIndex]: newScore
    }));
  };

  const calculateWhatIfPrediction = () => {
    if (!selectedCase) return null;

    let totalScore = 0;
    let totalWeight = 0;

    selectedCase.keyFactors.forEach((factor, index) => {
      const score = modifiedFactors[index] !== undefined ? modifiedFactors[index] : factor.score;
      totalScore += score * factor.weight;
      totalWeight += factor.weight;
    });

    const averageScore = totalScore / totalWeight;
    const newConfidence = Math.round(averageScore);
    const newPrediction = averageScore >= 60 ? 'Favorable' : 'Unfavorable';

    return {
      confidence: newConfidence,
      prediction: newPrediction,
      change: newConfidence - selectedCase.confidence
    };
  };

  const getPredictionColor = (prediction) => {
    switch (prediction) {
      case 'Favorable': return 'success';
      case 'Unfavorable': return 'error';
      default: return 'warning';
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Low': return 'success';
      case 'Medium': return 'warning';
      case 'High': return 'error';
      default: return 'neutral';
    }
  };

  const whatIfPrediction = showWhatIf ? calculateWhatIfPrediction() : null;

  return (
    <div className="prediction-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <br></br> <br></br> < br></br>
          <h1>Legal Judgment Prediction</h1>
          <p>AI-powered case outcome predictions based on historical data and AI analysis</p>
        </motion.div>

        {/* Document Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="upload-section"
        >
          <div className="upload-card">
            <FileText size={48} className="upload-icon" />
            <h3>Upload Legal Documents</h3>
            <p>Upload Court legal documents Only, Which is used for Prediction</p>
            <div className="upload-zone">
              <input
                type="file"
                id="document-upload"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleDocumentUpload}
                className="upload-input"
              />
              <label htmlFor="document-upload" className="btn btn-primary">
                <Download size={16} />
                Choose Files
              </label>
              {uploadedDocument && (
                <div className="uploaded-file">
                  <FileText size={16} />
                  <span>{uploadedDocument.name}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <div className="prediction-content">
          {/* Case Studies Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="case-studies-section"
          >
            <div className="case-studies-grid">
              {caseStudies.map((caseStudy) => (
                <motion.div
                  key={caseStudy.id}
                  className="case-study-card"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="case-header">
                    <div className="case-type">{caseStudy.type}</div>
                    <div className={`prediction-badge ${getPredictionColor(caseStudy.prediction)}`}>
                      {caseStudy.prediction}
                    </div>
                  </div>
                  
                  <h3>{caseStudy.title}</h3>
                  <p className="case-summary">{caseStudy.summary}</p>
                  
                  <div className="case-stats">
                    <div className="stat">
                      <TrendingUp size={16} />
                      <span>{caseStudy.confidence}% Confidence</span>
                    </div>
                    <div className="stat">
                      <AlertTriangle size={16} />
                      <span className={`risk-${getRiskColor(caseStudy.riskLevel)}`}>
                        {caseStudy.riskLevel} Risk
                      </span>
                    </div>
                    <div className="stat">
                      <Clock size={16} />
                      <span>{caseStudy.timeline}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAnalyzeCase(caseStudy)}
                    disabled={isAnalyzing}
                    className="btn btn-primary"
                  >
                    {isAnalyzing ? 'Analyzing...' : 'Analyze Case'}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Prediction Results */}
          <AnimatePresence>
            {selectedCase && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="prediction-results"
              >
                <div className="results-header">
                  <div className="header-left">
                    <button 
                      onClick={() => setSelectedCase(null)}
                      className="btn btn-text"
                    >
                      <ArrowLeft size={16} />
                      Back to Cases
                    </button>
                    <h2>Case Analysis: {selectedCase.title}</h2>
                  </div>
                  <div className="results-actions">
                    <button className="btn btn-secondary">
                      <Download size={16} />
                      Export Report
                    </button>
                    <button className="btn btn-secondary">
                      <Share2 size={16} />
                      Share
                    </button>
                  </div>
                </div>

                {/* Navigation Tabs */}
                <div className="results-tabs">
                  <button 
                    className={`tab ${activeTab === 'prediction' ? 'active' : ''}`}
                    onClick={() => setActiveTab('prediction')}
                  >
                    <Target size={16} />
                    Prediction
                  </button>
                  <button 
                    className={`tab ${activeTab === 'factors' ? 'active' : ''}`}
                    onClick={() => setActiveTab('factors')}
                  >
                    <BarChart3 size={16} />
                    Key Factors
                  </button>
                  <button 
                    className={`tab ${activeTab === 'similar' ? 'active' : ''}`}
                    onClick={() => setActiveTab('similar')}
                  >
                    <Search size={16} />
                    Similar Cases
                  </button>
                </div>

                {/* Prediction Tab */}
                {activeTab === 'prediction' && (
                  <div className="tab-content">
                    <div className="prediction-overview">
                      <div className="overview-card">
                        <div className="overview-main">
                          <div className={`prediction-outcome ${getPredictionColor(selectedCase.prediction)}`}>
                            <Target size={32} />
                            <div>
                              <h3>{selectedCase.prediction}</h3>
                              <p>Predicted Outcome</p>
                            </div>
                          </div>
                          <div className="confidence-score">
                            <div className="score">{selectedCase.confidence}%</div>
                            <p>Confidence Level</p>
                          </div>
                        </div>
                        
                        <div className="overview-details">
                          <div className="detail">
                            <Calendar size={16} />
                            <span>Estimated Timeline: {selectedCase.timeline}</span>
                          </div>
                          <div className="detail">
                            <DollarSign size={16} />
                            <span>Estimated Cost: {selectedCase.estimatedCost}</span>
                          </div>
                          <div className="detail">
                            <AlertTriangle size={16} />
                            <span className={`risk-${getRiskColor(selectedCase.riskLevel)}`}>
                              Risk Level: {selectedCase.riskLevel}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI Reasoning */}
                    <div className="reasoning-section">
                      <h3>AI Reasoning & Analysis</h3>
                      <div className="reasoning-content">
                        <p>{selectedCase.summary}</p>
                        <div className="reasoning-points">
                          <div className="reasoning-point">
                            <CheckCircle size={16} className="positive" />
                            <span>Strong supporting evidence in documented agreements</span>
                          </div>
                          <div className="reasoning-point">
                            <CheckCircle size={16} className="positive" />
                            <span>Favorable legal precedents in similar cases</span>
                          </div>
                          <div className="reasoning-point">
                            <AlertTriangle size={16} className="warning" />
                            <span>Moderate risk due to evidentiary gaps</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* Key Factors Tab */}
                {activeTab === 'factors' && (
                  <div className="tab-content">
                    <div className="factors-section">
                      <h3>Key Decision Factors</h3>
                      <div className="factors-grid">
                        {selectedCase.keyFactors.map((factor, index) => (
                          <div key={index} className={`factor-card factor-${factor.impact}`}>
                            <div className="factor-header">
                              <span className="factor-name">{factor.factor}</span>
                              <div className="factor-meta">
                                <span className="weight">Weight: {factor.weight * 100}%</span>
                                <div className="factor-score">{factor.score}%</div>
                              </div>
                            </div>
                            <div className="progress-bar">
                              <div 
                                className={`progress-fill factor-${factor.impact}`}
                                style={{ width: `${factor.score}%` }}
                              ></div>
                            </div>
                            <div className="factor-impact">
                              Impact: <span className={`impact-${factor.impact}`}>{factor.impact}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="recommendations-section">
                      <h3>Strategic Recommendations</h3>
                      <div className="recommendations-list">
                        {selectedCase.recommendations.map((rec, index) => (
                          <div key={index} className="recommendation-item">
                            <CheckCircle size={18} className="recommendation-icon" />
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Similar Cases Tab */}
                {activeTab === 'similar' && (
                  <div className="tab-content">
                    <div className="similar-cases-section">
                      <h3>Similar Historical Cases</h3>
                      <div className="similar-cases-list">
                        {selectedCase.similarCases.map((similarCase, index) => (
                          <div key={index} className="similar-case-item">
                            <div className="case-info">
                              <h4>{similarCase.case}</h4>
                              <div className="case-meta">
                                <span className="similarity">{similarCase.similarity}% Similar</span>
                                <span className="case-year">{similarCase.year}</span>
                              </div>
                            </div>
                            <div className={`case-outcome ${similarCase.outcome.toLowerCase().includes('win') || similarCase.outcome === 'Settlement' ? 'favorable' : 'unfavorable'}`}>
                              {similarCase.outcome}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Outcome Distribution */}
                    <div className="distribution-section">
                      <h3>Outcome Distribution</h3>
                      <div className="distribution-chart">
                        <div className="pie-chart">
                          <div className="pie-segment favorable" style={{ '--percentage': '75' }}></div>
                          <div className="pie-segment unfavorable" style={{ '--percentage': '25' }}></div>
                          <div className="pie-center">
                            <span>75%</span>
                            <small>Favorable</small>
                          </div>
                        </div>
                        <div className="distribution-stats">
                          <div className="stat-item">
                            <div className="stat-value">75%</div>
                            <div className="stat-label">Favorable Outcomes</div>
                          </div>
                          <div className="stat-item">
                            <div className="stat-value">25%</div>
                            <div className="stat-label">Unfavorable Outcomes</div>
                          </div>
                          <div className="stat-item">
                            <div className="stat-value">92%</div>
                            <div className="stat-label">Highest Similarity</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* What-If Analysis Tab */}
                {activeTab === 'whatif' && (
                  <div className="tab-content">
                    <div className="whatif-section">
                      <h3>What-If Scenario Analysis</h3>
                      <p>Modify key factors to see how changes might impact your case outcome</p>
                      
                      <div className="whatif-factors">
                        {selectedCase.keyFactors.map((factor, index) => (
                          <div key={index} className="whatif-factor">
                            <div className="factor-info">
                              <span className="factor-name">{factor.factor}</span>
                              <span className="current-score">Current: {factor.score}%</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={modifiedFactors[index] !== undefined ? modifiedFactors[index] : factor.score}
                              onChange={(e) => handleFactorChange(index, parseInt(e.target.value))}
                              className="score-slider"
                            />
                            <div className="slider-labels">
                              <span>0%</span>
                              <span className="modified-score">
                                {modifiedFactors[index] !== undefined ? modifiedFactors[index] : factor.score}%
                              </span>
                              <span>100%</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button 
                        onClick={() => setShowWhatIf(true)}
                        className="btn btn-primary whatif-button"
                      >
                        <Play size={16} />
                        Run What-If Analysis
                      </button>

                      {whatIfPrediction && (
                        <div className="whatif-results">
                          <h4>Predicted Impact</h4>
                          <div className="whatif-comparison">
                            <div className="original-prediction">
                              <h5>Original</h5>
                              <div className={`prediction ${getPredictionColor(selectedCase.prediction)}`}>
                                {selectedCase.prediction}
                              </div>
                              <div className="confidence">{selectedCase.confidence}%</div>
                            </div>
                            <div className="prediction-arrow">→</div>
                            <div className="new-prediction">
                              <h5>Modified</h5>
                              <div className={`prediction ${getPredictionColor(whatIfPrediction.prediction)}`}>
                                {whatIfPrediction.prediction}
                              </div>
                              <div className="confidence">
                                {whatIfPrediction.confidence}%
                                <span className={`change ${whatIfPrediction.change >= 0 ? 'positive' : 'negative'}`}>
                                  {whatIfPrediction.change >= 0 ? '+' : ''}{whatIfPrediction.change}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading State */}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="loading-analysis"
              >
                <div className="loading-content">
                  <div className="loading-spinner"></div>
                  <h3>Analyzing Case Data</h3>
                  <p>Our AI is processing legal precedents and case factors...</p>
                  <div className="loading-steps">
                    <div className="step active">Reading documents</div>
                    <div className="step">Analyzing legal precedents</div>
                    <div className="step">Calculating probabilities</div>
                    <div className="step">Generating insights</div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Prediction;