
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Project, Transaction, Invoice, CompanySettings, Notification } from '../types';
import { NAVIGATION } from '../constants';
import Dashboard from '../components/Dashboard';
import ProjectGrid from '../components/ProjectGrid';
import TransactionGrid from '../components/TransactionGrid';
import Analysis from '../components/Analysis';
import InvoiceSection from '../components/InvoiceSection';
import HRModule from '../components/HRModule';
import { 
  X, 
  Settings, 
  LogOut, 
  ChevronLeft,
  Camera,
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Sparkles,
  CheckSquare,
  Bell,
  Calculator,
  Users,
  Banknote,
  Upload,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowRight,
  Trash2,
  UserPlus,
  Shield
} from 'lucide-react';

const MASTER_ADMIN = {
  email: '1',
  password: '1',
  name: 'أحمد الكنجوني'
};

const HR_PASSWORD = '1';

const INITIAL_PROJECTS: Project[] = [
  { id: 'p1', name: 'عباس-اشبيليا القديم', code: 'PRJ-001', contractValue: 1000, extraWorkValue: 0, client: 'عباس', status: 'active' },
  { id: 'p2', name: 'اسامة-اشبيليا الجديد', code: 'PRJ-002', contractValue: 1000, extraWorkValue: 0, client: 'اسامة', status: 'active' },
  { id: 'p3', name: 'محمد الفردان -دمستان', code: 'PRJ-003', contractValue: 1000, extraWorkValue: 0, client: 'محمد الفردان', status: 'active' },
  { id: 'p4', name: 'مهيمن-صدد', code: 'PRJ-004', contractValue: 1000, extraWorkValue: 0, client: 'مهيمن', status: 'active' },
  { id: 'p5', name: 'ابتسام-المنامة', code: 'PRJ-005', contractValue: 1000, extraWorkValue: 0, client: 'ابتسام', status: 'active' },
  { id: 'p6', name: 'حسين عباس-مدينة حمد', code: 'PRJ-006', contractValue: 1000, extraWorkValue: 0, client: 'حسين عباس', status: 'active' },
  { id: 'p7', name: 'المكتب', code: 'OFFICE', contractValue: 1000, extraWorkValue: 0, client: 'الشركة', status: 'active' },
  { id: 'p8', name: 'البترول', code: 'FUEL', contractValue: 1000, extraWorkValue: 0, client: 'عام', status: 'active' },
];

const INITIAL_SETTINGS: CompanySettings = {
  companyName: 'STRUCTON MAINTENANCE AND CONTRACTING',
  crNumber: '138307-3',
  vatNumber: '220018453900002',
  address: 'Office 107 | Building 58 | Road 3803 | Block 738, A\'ali - Kingdom of Bahrain',
  phone: '+973 1744 1700',
  email: 'structonbh@gmail.com',
  bankName: 'Bahrain Islamic Bank (BisB)',
  iban: 'BH24BIBB00100000621965'
};

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true); 
  const [loginError, setLoginError] = useState('');
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<{name: string, email: string} | null>(null);

  const [isHRAuthorized, setIsHRAuthorized] = useState(false);
  const [hrPassInput, setHrPassInput] = useState('');
  const [hrError, setHrError] = useState(false);

  const [allowedUsers, setAllowedUsers] = useState<any[]>([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });
  
  const [currentModule, setCurrentModule] = useState<'accounting' | 'hr'>('accounting');
  const [activeTab, setActiveTab] = useState('transactions');
  const [showSettings, setShowSettings] = useState(false);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [companySettings, setCompanySettings] = useState<CompanySettings>(INITIAL_SETTINGS);
  
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); 

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedProjects = localStorage.getItem('binaa_projects');
      const savedTransactions = localStorage.getItem('binaa_transactions');
      const savedInvoices = localStorage.getItem('binaa_invoices');
      const savedSettings = localStorage.getItem('binaa_settings');
      const savedAllowedUsers = localStorage.getItem('binaa_allowed_users');
      const authStatus = localStorage.getItem('binaa_auth_status');
      const savedUserData = localStorage.getItem('binaa_logged_user');
      const savedNotifs = localStorage.getItem('binaa_notifications');
      
      if (savedProjects) setProjects(JSON.parse(savedProjects));
      if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
      if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
      if (savedSettings) setCompanySettings(JSON.parse(savedSettings));
      if (savedAllowedUsers) setAllowedUsers(JSON.parse(savedAllowedUsers));
      if (savedNotifs) setNotifications(JSON.parse(savedNotifs));
      
      if (authStatus === 'true' && savedUserData) {
        setIsLoggedIn(true);
        setLoggedInUser(JSON.parse(savedUserData));
      }
    }
  }, []);

  const pushNotification = (title: string, message: string, type: 'success' | 'warning' | 'info') => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      date: new Date(),
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 50)); 
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('binaa_projects', JSON.stringify(projects));
      localStorage.setItem('binaa_transactions', JSON.stringify(transactions));
      localStorage.setItem('binaa_invoices', JSON.stringify(invoices));
      localStorage.setItem('binaa_settings', JSON.stringify(companySettings));
      localStorage.setItem('binaa_allowed_users', JSON.stringify(allowedUsers));
      localStorage.setItem('binaa_notifications', JSON.stringify(notifications));
    }
  }, [projects, transactions, invoices, companySettings, allowedUsers, notifications]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let userData: {name: string, email: string} | null = null;
    
    if (loginEmail === MASTER_ADMIN.email && loginPassword === MASTER_ADMIN.password) {
      userData = { name: MASTER_ADMIN.name, email: MASTER_ADMIN.email };
    } else {
      const foundUser = allowedUsers.find(u => u.email === loginEmail && u.password === loginPassword);
      if (foundUser) userData = { name: foundUser.name || 'موظف مصرح له', email: foundUser.email };
    }

    if (userData) {
      setIsLoggedIn(true);
      setLoggedInUser(userData);
      if (rememberMe) {
        localStorage.setItem('binaa_auth_status', 'true');
        localStorage.setItem('binaa_logged_user', JSON.stringify(userData));
      }
      setShowWelcomeToast(true);
      setTimeout(() => setShowWelcomeToast(false), 5000);
      pushNotification('دخول النظام', `تم تسجيل دخول المستخدم: ${userData.name}`, 'info');
      return;
    }
    setLoginError('بيانات الدخول غير صحيحة');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUser(null);
    setIsHRAuthorized(false);
    localStorage.removeItem('binaa_auth_status');
    localStorage.removeItem('binaa_logged_user');
  };

  const handleAddAllowedUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.email || !newUser.password) return;
    if (allowedUsers.some(u => u.email === newUser.email) || newUser.email === MASTER_ADMIN.email) {
      alert('هذا البريد الإلكتروني مسجل مسبقاً');
      return;
    }
    const updatedUsers = [...allowedUsers, { ...newUser, id: Date.now().toString() }];
    setAllowedUsers(updatedUsers);
    setNewUser({ name: '', email: '', password: '' });
    pushNotification('إضافة مستخدم', `تم إنشاء حساب جديد لـ: ${newUser.name}`, 'success');
  };

  const handleRemoveAllowedUser = (id: string) => {
    const updatedUsers = allowedUsers.filter(u => u.id !== id);
    setAllowedUsers(updatedUsers);
    pushNotification('حذف مستخدم', `تم سحب صلاحيات الوصول للمستخدم`, 'warning');
  };

  const addProject = (p: Project) => { setProjects(prev => [p, ...prev]); pushNotification('مشروع جديد', `تمت إضافة المشروع: ${p.name}`, 'success'); };
  const updateProject = (updated: Project) => { setProjects(prev => prev.map(p => p.id === updated.id ? updated : p)); pushNotification('تحديث مشروع', `تم تعديل بيانات المشروع: ${updated.name}`, 'info'); };
  const deleteProject = (id: string) => { const p = projects.find(item => item.id === id); setProjects(prev => prev.filter(item => item.id !== id)); pushNotification('حذف مشروع', `تم حذف المشروع: ${p?.name || id}`, 'warning'); };

  const addTransaction = (t: Transaction) => { setTransactions(prev => [t, ...prev]); pushNotification('قيد جديد', `تم تسجيل مبلغ ${t.amount} BD`, 'success'); };
  const deleteTransaction = (id: string) => { setTransactions(prev => prev.filter(t => t.id !== id)); pushNotification('حذف قيد', `تم حذف عملية مالية من السجلات`, 'warning'); };
  const updateTransaction = (updated: Transaction) => { setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t)); pushNotification('تحديث قيد', `تم تعديل قيد مالي بنجاح`, 'info'); };

  const addInvoice = (inv: Invoice) => { setInvoices(prev => [inv, ...prev]); pushNotification('فاتورة جديدة', `تم إصدار المطالبة رقم: ${inv.invoiceNumber}`, 'success'); };
  const deleteInvoice = (id: string) => { setInvoices(prev => prev.filter(i => i.id !== id)); pushNotification('حذف فاتورة', `تم الحذف بنجاح`, 'warning'); };
  const updateInvoice = (updated: Invoice) => { setInvoices(prev => prev.map(i => i.id === updated.id ? updated : i)); pushNotification('تحديث فاتورة', `تم التعديل بنجاح`, 'info'); };

  const renderModuleContent = () => {
    if (showSettings) return renderSettings();
    if (currentModule === 'hr') {
      if (!isHRAuthorized) return (
        <div className="max-w-md mx-auto mt-20 p-10 bg-white rounded-[3rem] shadow-2xl border border-slate-100 text-center font-sans">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner"><Lock size={32} /></div>
          <h2 className="text-xl font-black text-slate-900 mb-2">قسم محمي بكلمة مرور</h2>
          <form onSubmit={(e) => { e.preventDefault(); if (hrPassInput === HR_PASSWORD) { setIsHRAuthorized(true); pushNotification('نظام الموظفين', 'تم الدخول لقسم الموارد البشرية', 'info'); } else { setHrError(true); setHrPassInput(''); } }} className="space-y-4">
            <input type="password" placeholder="••••••" autoFocus className={`w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl text-center text-2xl font-black outline-none ${hrError ? 'border-rose-300 bg-rose-50 text-rose-600' : 'border-slate-100'}`} value={hrPassInput} onChange={e => {setHrPassInput(e.target.value); setHrError(false);}} />
            <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-xl">فتح القسم</button>
          </form>
        </div>
      );
      return <HRModule />;
    }
    switch (activeTab) {
      case 'dashboard': return <Dashboard projects={projects} transactions={transactions} />;
      case 'projects': return <ProjectGrid projects={projects} transactions={transactions} invoices={invoices} onAddProject={addProject} onUpdateProject={updateProject} onDeleteProject={deleteProject} />;
      case 'transactions': return <TransactionGrid transactions={transactions} projects={projects} onAddTransaction={addTransaction} onDeleteTransaction={deleteTransaction} onUpdateTransaction={updateTransaction} />;
      case 'invoices': return <InvoiceSection projects={projects} transactions={transactions} invoices={invoices} companySettings={companySettings} onAddInvoice={addInvoice} onDeleteInvoice={deleteInvoice} onUpdateInvoice={updateInvoice} onAddTransaction={addTransaction} onDeleteTransaction={deleteTransaction} onUpdateTransaction={updateTransaction} />;
      case 'analysis': return <Analysis projects={projects} transactions={transactions} invoices={invoices} />;
      default: return <Dashboard projects={projects} transactions={transactions} />;
    }
  };

  const renderSettings = () => (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in slide-in-from-top-4 font-sans" dir="rtl">
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8 bg-[#1a4a8d] text-white flex justify-between items-center relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-1">إعدادات المنشأة</h3>
            <p className="text-blue-100 text-[11px] font-bold">إدارة الهوية الرسمية والبيانات البنكية</p>
          </div>
          <div className="relative z-10 group cursor-pointer" onClick={() => logoInputRef.current?.click()}>
            <div className="w-24 h-24 bg-white rounded-[1.5rem] flex items-center justify-center overflow-hidden shadow-2xl border-4 border-white">
              {companySettings.logo ? <img src={companySettings.logo} className="w-full h-full object-contain" alt="Logo" /> : <Camera size={32} className="text-slate-300" />}
            </div>
            <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={(e) => { const file = e.target.files?.[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => setCompanySettings({...companySettings, logo: reader.result as string}); reader.readAsDataURL(file); } }} />
          </div>
        </div>

        <div className="p-10 space-y-12">
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><Building2 size={18} className="text-[#1a4a8d]" /><h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">البيانات العامة</h4></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">اسم المنشأة</label><input className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black outline-none focus:ring-2 focus:ring-blue-500" value={companySettings.companyName} onChange={e => setCompanySettings({...companySettings, companyName: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">رقم السجل</label><input className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500" value={companySettings.crNumber} onChange={e => setCompanySettings({...companySettings, crNumber: e.target.value})} /></div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><Users size={18} className="text-indigo-600" /><h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">المستخدمين والصلاحيات</h4></div>
            <form onSubmit={handleAddAllowedUser} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input required placeholder="الاسم" className="bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-xs" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
                <input required type="email" placeholder="البريد" className="bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-xs" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
                <input required type="text" placeholder="كلمة المرور" className="bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-xs" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
              </div>
              <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-xl font-black text-xs shadow-lg">إضافة وتفعيل الحساب</button>
            </form>
            <div className="space-y-3">
               {allowedUsers.map(user => (
                 <div key={user.id} className="flex items