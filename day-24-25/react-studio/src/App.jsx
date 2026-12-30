import React, { useEffect, useState } from 'react';
import { Bell, Check, ChevronDown, ChevronRight, Code2, Menu, Moon, MoreHorizontal, Sparkles, Sun, X } from 'lucide-react';
import { navGroups } from './data/navigation.js';
import { readStorage, writeStorage } from './utils/storage.js';
import SectionErrorBoundary from './components/SectionErrorBoundary.jsx';
import Toast from './components/Toast.jsx';
import Dashboard from './studios/Dashboard.jsx';
import CounterStudio from './studios/CounterStudio.jsx';
import TabsStudio from './studios/TabsStudio.jsx';
import DropdownStudio from './studios/DropdownStudio.jsx';
import QuantityStudio from './studios/QuantityStudio.jsx';
import ListsStudio from './studios/ListsStudio.jsx';
import StatesStudio from './studios/StatesStudio.jsx';
import FormsStudio from './studios/FormsStudio.jsx';
import ModalsStudio from './studios/ModalsStudio.jsx';
import NotificationsStudio from './studios/NotificationsStudio.jsx';
import ThemeStudio from './studios/ThemeStudio.jsx';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [theme, setTheme] = useState(() => readStorage('rs-theme', 'dark') === 'light' ? 'light' : 'dark');
  const [accent, setAccent] = useState(() => { const saved = readStorage('rs-accent', '#19bfdc'); return typeof saved === 'string' && /^#[0-9a-fA-F]{6}$/.test(saved) ? saved : '#19bfdc'; });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [activity, setActivity] = useState(() => { const saved = readStorage('rs-activity', ['Opened React Studio', 'Changed workspace theme', 'Explored Counter Studio']); return Array.isArray(saved) ? saved.filter(item => typeof item === 'string').slice(0, 8) : ['Opened React Studio', 'Changed workspace theme', 'Explored Counter Studio']; });
  const [interactions, setInteractions] = useState(0);
  const [completed, setCompleted] = useState(() => { const saved = readStorage('rs-completed', []); return Array.isArray(saved) ? saved.filter(item => typeof item === 'string') : []; });
  const notify = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts(current => [...current, { id, message, type }]);
    setActivity(current => [message, ...current].slice(0, 8));
  };
  const closeToast = id => setToasts(current => current.filter(toast => toast.id !== id));
  const act = handler => (...args) => { setInteractions(current => current + 1); return handler?.(...args); };
  const navigate = id => {
    setPage(id); setSidebarOpen(false); setInteractions(current => current + 1);
    if (id !== 'dashboard') setCompleted(current => current.includes(id) ? current : [...current, id]);
  };
  useEffect(() => { writeStorage('rs-theme', theme); }, [theme]);
  useEffect(() => { writeStorage('rs-accent', accent); }, [accent]);
  useEffect(() => { writeStorage('rs-activity', activity); }, [activity]);
  useEffect(() => { writeStorage('rs-completed', completed); }, [completed]);
  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.style.setProperty('--accent', accent); }, [theme, accent]);
  const pageNames = Object.fromEntries(navGroups.flatMap(group => group.items.map(item => [item.id, item.label])));
  const activeStudio = {
    dashboard: <Dashboard navigate={navigate} activity={activity} interactions={interactions} completed={completed} />,
    counter: <CounterStudio notify={notify} act={act} />,
    tabs: <TabsStudio act={act} />,
    dropdowns: <DropdownStudio act={act} />,
    quantity: <QuantityStudio act={act} />,
    lists: <ListsStudio notify={notify} act={act} />,
    states: <StatesStudio notify={notify} act={act} />,
    forms: <FormsStudio notify={notify} act={act} />,
    modals: <ModalsStudio act={act} />,
    notifications: <NotificationsStudio notify={notify} toasts={toasts} />,
    theme: <ThemeStudio theme={theme} setTheme={setTheme} accent={accent} setAccent={setAccent} notify={notify} />
  }[page];
  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Code2 size={22}/></div><div><b>react<span>studio</span></b><small>INTERACTIVE PLAYGROUND</small></div><button className="icon-btn mobile-close" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={18}/></button></div>
      <div className="workspace-switch"><div className="workspace-avatar">R</div><div><b>My workspace</b><small>Personal plan</small></div><ChevronDown size={15}/></div>
      <nav aria-label="Main navigation">{navGroups.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item => <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} aria-current={page === item.id ? 'page' : undefined} onClick={() => navigate(item.id)}><item.icon size={17}/><span>{item.label}</span>{item.id === 'lists' && <i className="nav-badge">25</i>}</button>)}</div>)}</nav>
      <div className="sidebar-bottom"><div className="learning-card"><div className="learning-card-icon"><Sparkles size={16}/></div><b>Keep the momentum</b><p>Small steps make great developers. Keep exploring.</p><div className="mini-progress"><span style={{ width: `${Math.min(100, completed.length / 11 * 100)}%` }}/></div><small>{completed.length} of 11 studios explored</small></div><div className="profile-row"><div className="profile-avatar">AA</div><div><b>Afnan Ahmed</b><small>Frontend learner</small></div><MoreHorizontal size={18}/></div></div>
    </aside>
    {sidebarOpen && <button className="scrim" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"/>}
    <main className="main-area"><header className="topbar"><div className="topbar-left"><button className="icon-btn menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={20}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{pageNames[page]}</b></div></div><div className="topbar-right"><div className="status-pill"><span/> All changes saved</div><button className="icon-btn" onClick={() => notify('You are all caught up!', 'info')} aria-label="Notifications"><Bell size={18}/></button><button className="theme-toggle" onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button><div className="top-avatar">AA</div></div></header>
      <SectionErrorBoundary key={page} onRecover={() => setPage('dashboard')}><div className="page-content">{activeStudio}</div></SectionErrorBoundary>
      <footer className="footer"><span>React Studio <b>·</b> Built for curious minds</span><span>Made to learn React <Sparkles size={13}/></span></footer>
    </main><div className="toast-stack" aria-live="polite">{toasts.map(toast => <Toast key={toast.id} toast={toast} onClose={() => closeToast(toast.id)}/>)}</div>
  </div>;
}
