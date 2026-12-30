import React from 'react';
import { Check, MoreHorizontal, Palette } from 'lucide-react';

import SectionTitle from '../components/SectionTitle.jsx';

function ThemeStudio({theme,setTheme,accent,setAccent,notify}) {
  const colors=[['Cyan','#19bfdc'],['Ocean','#168da5'],['Teal','#20b8a5'],['Ice','#8bcbd7'],['Slate','#7896a3']];
  return <>
    <SectionTitle eyebrow="PERSONALIZATION · APPEARANCE" title="Theme studio" description="Make the workspace yours. Theme and accent preferences are saved automatically." action={<span className="concept-pill"><Palette size={14}/> Appearance</span>} />
    <div className="theme-layout">
      <section className="panel theme-controls">
        <div className="eyebrow">COLOR MODE</div><h3>Choose your atmosphere</h3>
        <div className="theme-options">
          <button className={theme==='dark'?'chosen':''} onClick={()=>setTheme('dark')}><div className="theme-swatch dark-swatch"><span/><span/><span/></div><b>Dark mode</b><small>Deep and focused</small>{theme==='dark'&&<Check size={16}/>}</button>
          <button className={theme==='light'?'chosen':''} onClick={()=>setTheme('light')}><div className="theme-swatch light-swatch"><span/><span/><span/></div><b>Light mode</b><small>Clean and bright</small>{theme==='light'&&<Check size={16}/>}</button>
        </div>
        <div className="divider-line"/><div className="eyebrow">ACCENT COLOR</div><h3>Pick your signature</h3>
        <div className="accent-options">{colors.map(([name,color])=><button key={name} className={accent===color?'selected':''} onClick={()=>{setAccent(color);notify(`${name} accent applied`,'success');}} aria-label={`${name} accent`} title={name}><span style={{background:color}}/>{accent===color&&<Check size={14}/>}</button>)}</div>
        <p className="muted-copy">Your accent color is applied across buttons, highlights and interactive states.</p>
      </section>
      <section className="panel theme-preview">
        <div className="panel-heading"><div><div className="eyebrow">LIVE PREVIEW</div><h3>Your workspace</h3></div><span className="live-status"><i/> LIVE</span></div>
        <div className="preview-window">
          <div className="preview-window-top"><div className="preview-dots"><i/><i/><i/></div><span>reactstudio.app</span><MoreHorizontal size={16}/></div>
          <div className="preview-window-body"><div className="preview-mini-side"><div/><div/><div/><div/></div><div className="preview-mini-content"><div className="preview-mini-title"/><div className="preview-mini-cards"><span/><span/><span/></div><div className="preview-mini-block"/><div className="preview-mini-lines"><i/><i/><i/></div></div></div>
        </div>
        <div className="theme-preview-meta"><span><i style={{background:accent}}/> {colors.find(c=>c[1]===accent)?.[0]||'Custom'} accent</span><span>{theme==='dark'?'Dark appearance':'Light appearance'}</span></div>
      </section>
    </div>
  </>;
}

export default ThemeStudio;
