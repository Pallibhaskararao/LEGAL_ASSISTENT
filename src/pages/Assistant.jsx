import React from 'react';
import  ChatBot from 'react-chatbotify';
import { motion } from 'framer-motion';
import { MessageCircle, Scale, BookOpen, FileText, Users } from 'lucide-react';
import './Assistant.css';

const Assistant = () => {
  const steps = [
    {
      id: 'welcome',
      message: "Hello! I'm your AI Legal Assistant. I can help you with legal document analysis, contract review, case research, and general legal guidance. How can I assist you today?",
      trigger: 'main-options',
    },
    {
      id: 'main-options',
      options: [
        { value: 'contract-review', label: '📝 Contract Review', trigger: 'contract-review' },
        { value: 'case-research', label: '🔍 Case Research', trigger: 'case-research' },
        { value: 'legal-advice', label: '⚖️ General Legal Advice', trigger: 'legal-advice' },
      ],
    },
    // Document Analysis Flow
    {
      id: 'document-analysis',
      message: "I can help you analyze legal documents. What type of document would you like me to review?",
      trigger: 'document-type',
    },
    {
      id: 'document-type',
      options: [
        { value: 'rental-agreement', label: 'Rental Agreement', trigger: 'analyze-rental' },
        { value: 'employment-contract', label: 'Employment Contract', trigger: 'analyze-employment' },
        { value: 'nda', label: 'NDA (Non-Disclosure)', trigger: 'analyze-nda' },
        { value: 'business-contract', label: 'Business Contract', trigger: 'analyze-business' },
        { value: 'other-doc', label: 'Other Document', trigger: 'analyze-other' },
      ],
    },
    {
      id: 'analyze-rental',
      message: "For rental agreements, I can check for: security deposit limits, maintenance responsibilities, termination clauses, and local compliance. Would you like me to analyze a specific clause or the entire document?",
      trigger: 'analysis-depth',
    },
    {
      id: 'analyze-employment',
      message: "Employment contracts involve: non-compete clauses, termination conditions, benefits, and statutory compliance. What specific aspect concerns you?",
      trigger: 'employment-specific',
    },
    {
      id: 'employment-specific',
      options: [
        { value: 'non-compete', label: 'Non-compete Clause', trigger: 'non-compete-analysis' },
        { value: 'termination', label: 'Termination Conditions', trigger: 'termination-analysis' },
        { value: 'benefits', label: 'Employee Benefits', trigger: 'benefits-analysis' },
        { value: 'compliance', label: 'Legal Compliance', trigger: 'compliance-analysis' },
      ],
    },
    {
      id: 'non-compete-analysis',
      message: "Non-compete clauses should be reasonable in duration and geographic scope. Typically, 6-12 months is considered reasonable. Overly restrictive clauses may not be enforceable. Would you like me to review your specific clause?",
      end: true,
    },
    {
      id: 'analysis-depth',
      options: [
        { value: 'full-analysis', label: 'Full Document Analysis', trigger: 'full-analysis-result' },
        { value: 'specific-clause', label: 'Specific Clause Review', trigger: 'clause-review' },
        { value: 'risk-assessment', label: 'Risk Assessment', trigger: 'risk-assessment-result' },
      ],
    },
    {
      id: 'full-analysis-result',
      message: "I'll analyze the entire document for compliance, risks, and key clauses. Please upload the document or describe the main sections you're concerned about.",
      end: true,
    },
    // Contract Review Flow
    {
      id: 'contract-review',
      message: "I can help review contracts for potential risks, unclear terms, and compliance issues. What type of contract are we reviewing?",
      trigger: 'contract-type',
    },
    {
      id: 'contract-type',
      options: [
        { value: 'service', label: 'Service Agreement', trigger: 'service-contract' },
        { value: 'partnership', label: 'Partnership Agreement', trigger: 'partnership-contract' },
        { value: 'purchase', label: 'Purchase Agreement', trigger: 'purchase-contract' },
        { value: 'loan', label: 'Loan Agreement', trigger: 'loan-contract' },
      ],
    },
    {
      id: 'service-contract',
      message: "Service agreements should clearly define: scope of work, payment terms, deliverables timeline, and termination conditions. Key risks include ambiguous scope and unfair termination clauses.",
      trigger: 'service-specific',
    },
    {
      id: 'service-specific',
      options: [
        { value: 'scope', label: 'Scope of Work', trigger: 'scope-review' },
        { value: 'payment', label: 'Payment Terms', trigger: 'payment-review' },
        { value: 'termination', label: 'Termination Clause', trigger: 'termination-review' },
      ],
    },
    {
      id: 'scope-review',
      message: "The scope should be specific and measurable. Vague terms like 'related services' can lead to disputes. Ensure all deliverables are clearly listed with deadlines.",
      end: true,
    },
    // Case Research Flow
    {
      id: 'case-research',
      message: "I can help research similar cases and legal precedents. What area of law are you interested in?",
      trigger: 'case-area',
    },
    {
      id: 'case-area',
      options: [
        { value: 'property', label: 'Property Law', trigger: 'property-cases' },
        { value: 'employment', label: 'Employment Law', trigger: 'employment-cases' },
        { value: 'consumer', label: 'Consumer Protection', trigger: 'consumer-cases' },
        { value: 'corporate', label: 'Corporate Law', trigger: 'corporate-cases' },
      ],
    },
    {
      id: 'property-cases',
      message: "For property law, I can research cases on: tenant rights, property disputes, rental agreements, and ownership issues. What specific issue are you facing?",
      trigger: 'property-issue',
    },
    {
      id: 'property-issue',
      options: [
        { value: 'eviction', label: 'Eviction Process', trigger: 'eviction-research' },
        { value: 'deposit', label: 'Security Deposit', trigger: 'deposit-research' },
        { value: 'maintenance', label: 'Maintenance Disputes', trigger: 'maintenance-research' },
      ],
    },
    {
      id: 'eviction-research',
      message: "Eviction laws vary by state. Generally, proper notice must be given (usually 30 days), and eviction requires court order. Illegal lockouts are prohibited. Recent cases show courts favor tenants' rights when proper procedure isn't followed.",
      end: true,
    },
    // Legal Advice Flow
    {
      id: 'legal-advice',
      message: "I can provide general legal guidance on various matters. Please note this is informational and not a substitute for professional legal advice. What area do you need guidance on?",
      trigger: 'advice-area',
    },
    {
      id: 'advice-area',
      options: [
        { value: 'rights', label: 'Know Your Rights', trigger: 'rights-guidance' },
        { value: 'procedures', label: 'Legal Procedures', trigger: 'procedures-guidance' },
        { value: 'documents', label: 'Legal Documents', trigger: 'documents-guidance' },
        { value: 'disputes', label: 'Dispute Resolution', trigger: 'disputes-guidance' },
      ],
    },
    {
      id: 'rights-guidance',
      message: "Understanding your legal rights is crucial. Common areas include: tenant rights, employee rights, consumer rights, and privacy rights. Which specific area would you like to know more about?",
      trigger: 'rights-specific',
    },
    {
      id: 'rights-specific',
      options: [
        { value: 'tenant', label: 'Tenant Rights', trigger: 'tenant-rights' },
        { value: 'employee', label: 'Employee Rights', trigger: 'employee-rights' },
        { value: 'consumer', label: 'Consumer Rights', trigger: 'consumer-rights' },
      ],
    },
    {
      id: 'tenant-rights',
      message: "Tenants have rights to: habitable living conditions, privacy, security deposit return, and protection from illegal eviction. Landlords must provide proper notice for entry and cannot discriminate.",
      end: true,
    },
    // Find Lawyer Flow
    {
      id: 'find-lawyer',
      message: "I can help you find qualified legal professionals based on your needs. What type of lawyer are you looking for?",
      trigger: 'lawyer-specialization',
    },
    {
      id: 'lawyer-specialization',
      options: [
        { value: 'property-lawyer', label: 'Property Lawyer', trigger: 'property-lawyer-info' },
        { value: 'employment-lawyer', label: 'Employment Lawyer', trigger: 'employment-lawyer-info' },
        { value: 'corporate-lawyer', label: 'Corporate Lawyer', trigger: 'corporate-lawyer-info' },
        { value: 'family-lawyer', label: 'Family Lawyer', trigger: 'family-lawyer-info' },
      ],
    },
    {
      id: 'property-lawyer-info',
      message: "Property lawyers handle: rental disputes, property transactions, zoning issues, and ownership disputes. They typically charge ₹5,000 - ₹20,000 for consultation. Would you like me to connect you with verified property lawyers in your area?",
      trigger: 'lawyer-connection',
    },
    {
      id: 'lawyer-connection',
      options: [
        { value: 'yes-connect', label: 'Yes, Connect Me', trigger: 'connection-success' },
        { value: 'more-info', label: 'More Information', trigger: 'more-lawyer-info' },
      ],
    },
    {
      id: 'connection-success',
      message: "Great! I'm connecting you with verified lawyers. You'll receive contact information shortly. Meanwhile, is there anything else I can help with?",
      trigger: 'additional-help',
    },
    {
      id: 'additional-help',
      options: [
        { value: 'yes-more', label: 'Yes, More Help', trigger: 'main-options' },
        { value: 'no-thanks', label: 'No, Thank You', trigger: 'end-chat' },
      ],
    },
    {
      id: 'end-chat',
      message: "Thank you for using Legal AI Assistant! Remember to consult with a qualified lawyer for specific legal matters. Have a great day!",
      end: true,
    },
  ];

  const theme = {
    primaryColor: "#2563eb",
    secondaryColor: "#7c3aed",
    fontFamily: "Inter, sans-serif",
    botMessageBox: {
      backgroundColor: "#f8fafc",
      border: "1px solid #e2e8f0",
      borderRadius: "12px",
    },
    userMessageBox: {
      backgroundColor: "#2563eb",
      color: "white",
      borderRadius: "12px",
    },
    chatButton: {
      backgroundColor: "#2563eb",
    },
    quickReply: {
      background: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "8px",
      color: "#1e293b",
    },
    quickReplyHover: {
      background: "#f1f5f9",
      border: "1px solid #2563eb",
    }
  };

  const features = [
    {
      icon: Scale,
      title: "Case Research",
      description: "Find relevant legal precedents and similar cases"
    },
    {
      icon: BookOpen,
      title: "Legal Guidance",
      description: "Get explanations of legal terms and procedures"
    },
  ];

  return (
    <div className="assistant-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1>AI Legal Assistant</h1>
          <p>Get instant legal guidance and document analysis with our AI-powered assistant</p>
        </motion.div>

        <div className="assistant-content">
          {/* Features Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="features-overview"
          >
            <h2>How I Can Help You</h2>
            <div className="features-grid">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    className="feature-card"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="feature-icon">
                      <Icon size={32} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* ChatBot Integration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="chatbot-section"
          >
            <div className="chatbot-container">
              <div className="chatbot-header">
                <div className="assistant-info">
                  <MessageCircle size={24} />
                  <div>
                    <h3>Legal AI Assistant</h3>
                    <div className="online-status">
                      <div className="online-dot"></div>
                      Online & Ready to Help
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="chatbot-wrapper">
                <ChatBot 
                  steps={steps}
                  theme={theme}
                  header={{ title: "Legal Assistant" }}
                  botBubble={{ showAvatar: true, avatar: "⚖️" }}
                  userBubble={{ showAvatar: true, avatar: "👤" }}
                  chatHistory={true}
                  chatInput={{ placeholder: "Type your legal question..." }}
                  footer={{ text: "AI Legal Assistant - Providing general guidance only" }}
                  settings={{
                    general: {
                      embedded: true,
                      startOpen: true,
                      startChatOpened: true,
                      rememberHistory: true,
                      enableUnreadMessageView: true,
                    },
                    chatButton: {
                      icon: "⚖️",
                    }
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="disclaimer-section"
          >
            <div className="disclaimer-card">
              <h3>⚠️ Important Disclaimer</h3>
              <p>
                This AI Legal Assistant provides general information and guidance only. 
                It does not constitute legal advice and should not be relied upon as such. 
                Always consult with a qualified legal professional for specific legal matters. 
                The information provided may not reflect the most current legal developments.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Assistant;