import { LayoutDashboard, Gauge, PanelTop, ChevronsUpDown, ShoppingBag, ListFilter, Layers3, FormInput, MousePointer2, Bell, Palette } from 'lucide-react';

export const navGroups = [
  { label: 'WORKSPACE', items: [{id:'dashboard',label:'Dashboard',icon:LayoutDashboard},{id:'counter',label:'Counter studio',icon:Gauge},{id:'tabs',label:'Tabs & panels',icon:PanelTop},{id:'dropdowns',label:'Dropdown studio',icon:ChevronsUpDown},{id:'quantity',label:'Quantity selector',icon:ShoppingBag}] },
  { label: 'REACT FUNDAMENTALS', items: [{id:'lists',label:'Lists & filters',icon:ListFilter},{id:'states',label:'UI states',icon:Layers3},{id:'forms',label:'Forms studio',icon:FormInput},{id:'modals',label:'Modal studio',icon:MousePointer2},{id:'notifications',label:'Notifications',icon:Bell}] },
  { label: 'PREFERENCES', items: [{id:'theme',label:'Theme studio',icon:Palette}] }
];
