import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
const icons = {success: CheckCircle2, error: AlertCircle, info: Info, warning: AlertTriangle};
export default function Toast({ toast, onClose }) {
  const Icon = icons[toast.type] || Info;
  useEffect(() => { const timer = setTimeout(onClose, 3800); return () => clearTimeout(timer); }, [toast.id, onClose]);
  return <div className={`toast ${toast.type}`} role="status"><Icon size={19}/><span>{toast.message}</span><button className="icon-btn" onClick={onClose} aria-label="Dismiss notification"><X size={16}/></button></div>;
}
