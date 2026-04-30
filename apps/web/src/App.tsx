import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import ResponsibleAIDashboard from './pages/ResponsibleAIDashboard';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400">The Responsible AI evaluation engine is currently performing high-frequency behavioral audits. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<ResponsibleAIDashboard />} />
          <Route path="/bias" element={<Placeholder name="Demographic Bias Evaluation" />} />
          <Route path="/safety" element={<Placeholder name="Safety & Content Moderation" />} />
          <Route path="/explainability" element={<Placeholder name="AI Explainability Viewer" />} />
          <Route path="/risk" element={<Placeholder name="Multi-Dimensional Risk Scoring" />} />
          <Route path="/governance" element={<Placeholder name="AI Governance & Policy Management" />} />
          <Route path="/data" element={<Placeholder name="Ethical Data Governance" />} />
          <Route path="/audit" element={<Placeholder name="Decision Audit Traceability" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
