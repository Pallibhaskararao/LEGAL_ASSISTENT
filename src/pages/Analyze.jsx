import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  AlertTriangle, 
  BookOpen,
  Download,
  Copy,
  ChevronRight
} from 'lucide-react';
import './Analyze.css';

const Analyze = ({ currentDocument }) => {
  const [activeTool, setActiveTool] = useState(null);
  const [analysisResults, setAnalysisResults] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const analysisTools = [
    {
      id: 'summary',
      name: 'Document Summary',
      icon: FileText,
      description: 'Get a plain-language summary of your document',
      color: 'blue'
    },
    {
      id: 'risk',
      name: 'Risk Assessment',
      icon: AlertTriangle,
      description: 'Identify potential legal risks and issues',
      color: 'red'
    },
    {
      id: 'clause',
      name: 'Clause Extraction',
      icon: BookOpen,
      description: 'Extract and explain key legal clauses',
      color: 'green'
    }
  ];

  const mockAnalysisData = {
    summary: {
      title: "Document Summary",
      content: "This rental agreement between John Doe (Landlord) and Jane Smith (Tenant) covers a 12-month residential lease for the property located at 123 Main Street, Mumbai. Key terms include monthly rent of ₹25,000, security deposit of ₹50,000 (equivalent to 2 months' rent), and clearly defined maintenance responsibilities. The agreement includes standard clauses for termination, notice periods, and dispute resolution.",
      keyPoints: [
        "12-month fixed term lease",
        "Monthly rent: ₹25,000 due by 5th of each month",
        "Security deposit: ₹50,000 (refundable)",
        "Maintenance: Landlord responsible for structural repairs",
        "Notice period: 30 days for termination"
      ]
    },
    risk: {
      title: "Risk Assessment",
      content: "The document shows moderate risk levels with a few areas requiring attention.",
      risks: [
        {
          level: "High",
          type: "Security Deposit",
          description: "Security deposit exceeds the legal limit of 2 months' rent under local tenancy laws",
          suggestion: "Consider reducing to ₹50,000 maximum"
        },
        {
          level: "Medium",
          type: "Maintenance Clause",
          description: "Ambiguous language regarding emergency repairs timeline",
          suggestion: "Specify 24-hour response time for urgent repairs"
        },
        {
          level: "Low",
          type: "Termination Clause",
          description: "Notice period aligns with standard practice",
          suggestion: "No changes needed"
        }
      ]
    },
    clause: {
      title: "Key Clauses Extracted",
      clauses: [
        {
          name: "Parties Clause",
          content: "Identifies Landlord: John Doe and Tenant: Jane Smith with complete contact information.",
          importance: "High",
          explanation: "Properly identifies all parties involved in the agreement."
        },
        {
          name: "Rent Payment Clause",
          content: "Specifies monthly rent of ₹25,000 payable by 5th of each month via bank transfer.",
          importance: "High",
          explanation: "Clear payment terms with specific due date and method."
        },
        {
          name: "Security Deposit",
          content: "₹50,000 security deposit to be refunded within 30 days of termination, minus deductions.",
          importance: "High",
          explanation: "Deposit amount and refund terms clearly stated."
        },
        {
          name: "Maintenance Responsibilities",
          content: "Landlord handles structural repairs; Tenant handles minor maintenance and cleanliness.",
          importance: "Medium",
          explanation: "Clear division of maintenance responsibilities."
        }
      ]
    }
  };

  const handleToolClick = async (toolId) => {
    setIsProcessing(true);
    setActiveTool(toolId);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setAnalysisResults(prev => ({
      ...prev,
      [toolId]: mockAnalysisData[toolId]
    }));
    setIsProcessing(false);
  };

  const handleExport = () => {
    // Export functionality
    console.log('Exporting analysis results');
  };

  const handleCopy = () => {
    // Copy to clipboard functionality
    navigator.clipboard.writeText(JSON.stringify(analysisResults, null, 2));
    console.log('Copied to clipboard');
  };

  const renderAnalysisContent = () => {
    if (!activeTool || !analysisResults[activeTool]) return null;

    const data = analysisResults[activeTool];

    switch (activeTool) {
      case 'summary':
        return (
          <div className="analysis-result">
            <h3>{data.title}</h3>
            <p className="result-content">{data.content}</p>
            <div className="key-points">
              <h4>Key Points:</h4>
              <ul>
                {data.keyPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'risk':
        return (
          <div className="analysis-result">
            <h3>{data.title}</h3>
            <p className="result-content">{data.content}</p>
            <div className="risk-list">
              {data.risks.map((risk, index) => (
                <div key={index} className={`risk-item risk-${risk.level.toLowerCase()}`}>
                  <div className="risk-header">
                    <span className="risk-level">{risk.level} Risk</span>
                    <span className="risk-type">{risk.type}</span>
                  </div>
                  <p className="risk-description">{risk.description}</p>
                  <p className="risk-suggestion">
                    <strong>Suggestion:</strong> {risk.suggestion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'clause':
        return (
          <div className="analysis-result">
            <h3>{data.title}</h3>
            <div className="clause-list">
              {data.clauses.map((clause, index) => (
                <div key={index} className="clause-item">
                  <div className="clause-header">
                    <h4>{clause.name}</h4>
                    <span className={`importance ${clause.importance.toLowerCase()}`}>
                      {clause.importance} Importance
                    </span>
                  </div>
                  <p className="clause-content">{clause.content}</p>
                  <p className="clause-explanation">
                    <strong>Explanation:</strong> {clause.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="analyze-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1>AI Document Analysis</h1>
          <p>Advanced AI tools to analyze your legal documents</p>
        </motion.div>

        <div className="analyze-layout">
          {/* Tools Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="tools-section"
          >
            <h2>Analysis Tools</h2>
            <div className="tools-grid">
              {analysisTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <motion.button
                    key={tool.id}
                    className={`tool-card ${activeTool === tool.id ? 'active' : ''} ${tool.color}`}
                    onClick={() => handleToolClick(tool.id)}
                    disabled={isProcessing}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="tool-icon">
                      <Icon size={24} />
                    </div>
                    <div className="tool-info">
                      <h3>{tool.name}</h3>
                      <p>{tool.description}</p>
                    </div>
                    {activeTool === tool.id && (
                      <ChevronRight size={16} className="active-indicator" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Output Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="output-section"
          >
            <div className="output-header">
              <h2>Analysis Results</h2>
              <div className="output-actions">
                <button 
                  className="btn btn-secondary btn-small"
                  onClick={handleCopy}
                  disabled={!activeTool}
                >
                  <Copy size={16} />
                  Copy
                </button>
                <button 
                  className="btn btn-secondary btn-small"
                  onClick={handleExport}
                  disabled={!activeTool}
                >
                  <Download size={16} />
                  Export
                </button>
              </div>
            </div>

            <div className="output-content">
              <AnimatePresence mode="wait">
                {isProcessing ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="loading-state"
                  >
                    <div className="loading-spinner"></div>
                    <p>Analyzing document... This may take a few seconds.</p>
                  </motion.div>
                ) : activeTool ? (
                  <motion.div
                    key={activeTool}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="analysis-results"
                  >
                    {renderAnalysisContent()}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="empty-state"
                  >
                    <FileText size={48} className="empty-icon" />
                    <h3>Select an Analysis Tool</h3>
                    <p>Choose from the tools on the left to start analyzing your legal document</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Analyze;