import React from 'react';
import { AlertCircle, LayoutDashboard } from 'lucide-react';

export default class SectionErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { console.error('React Studio section render error:', error, info); }
  render() {
    if (this.state.hasError) {
      return <main className="section-error page-content">
        <div className="section-error-card">
          <div className="section-error-icon"><AlertCircle size={25}/></div>
          <div className="eyebrow">SECTION RECOVERY</div>
          <h2>This workspace section needs a refresh.</h2>
          <p>The rest of React Studio is still available. Reload this section to try again.</p>
          <button className="btn btn-primary" onClick={() => this.props.onRecover?.()}><LayoutDashboard size={15}/> Back to dashboard</button>
        </div>
      </main>;
    }
    return this.props.children;
  }
}