// Mock data for PulmoCare diagnostic platform

export const mockDiagnosticResult = {
  disease: "COPD",
  confidence: 87.5,
  severity: "Moderate",
  recommendations: [
    "Consult a pulmonologist immediately",
    "Avoid smoking and secondhand smoke",
    "Consider pulmonary rehabilitation",
    "Regular breathing exercises recommended"
  ]
};

export const mockXrayAnalysis = {
  status: "completed",
  findings: "Mild emphysematous changes detected",
  confidence: 82.3,
  uploadDate: new Date().toISOString()
};

export const mockCTScanAnalysis = {
  status: "completed",
  findings: "Bronchial wall thickening observed",
  severity: "Mild to Moderate",
  confidence: 89.7,
  uploadDate: new Date().toISOString()
};

export const mockDoctors = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    specialty: "Pulmonology",
    experience: "15 years",
    available: true
  },
  {
    id: 2,
    name: "Dr. James Chen",
    specialty: "Respiratory Medicine",
    experience: "12 years",
    available: true
  }
];

export const mockEducationalResources = [
  {
    id: 1,
    title: "Understanding COPD",
    description: "Comprehensive guide to Chronic Obstructive Pulmonary Disease",
    duration: "10 min read"
  },
  {
    id: 2,
    title: "Pneumonia Prevention",
    description: "Essential tips for preventing and managing pneumonia",
    duration: "8 min read"
  },
  {
    id: 3,
    title: "Breathing Exercises",
    description: "Effective techniques to improve lung function",
    duration: "5 min read"
  }
];

export const mockVoiceAnalysis = {
  status: "analyzed",
  breathingPattern: "Irregular with wheezing detected",
  recommendation: "Consult doctor for detailed assessment",
  confidence: 78.5
};
