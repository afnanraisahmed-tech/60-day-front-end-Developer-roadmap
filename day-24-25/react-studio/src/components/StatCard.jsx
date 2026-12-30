import React from 'react';
export default function StatCard({ icon: Icon, label, value, note, tone = 'violet' }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><strong>{value}</strong><small>{note}</small></article>;
}
