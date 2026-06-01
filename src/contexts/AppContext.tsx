import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Role = 'Patient' | 'Doctor' | 'Caretaker' | 'Admin';
export type Language = 'en' | 'sw';

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    appName: 'Cloud Health Care Connect',
    welcome: 'Welcome back',
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    role: 'Select Role',
    patient: 'Patient',
    doctor: 'Doctor',
    caretaker: 'Caretaker',
    admin: 'Admin',
    sos: 'SOS EMERGENCY',
    appointments: 'Appointments',
    records: 'Medical Records',
    location: 'Track Location',
    consultation: 'Video Call',
    logout: 'Logout',
    swahili: 'Kiswahili',
    english: 'English',
    emergency_sent: 'Emergency SOS Alert Sent to Caretaker!',
    booking: 'Book Appointment',
    availability: 'Set Availability',
    patient_records: 'Patient Records',
    system_stats: 'System Statistics',
    user_management: 'User Management',
    placeholder_email: 'Enter your email',
    placeholder_password: 'Enter your password',
    forgot_password: 'Forgot Password?',
    not_verified: 'Please verify your email.',
    upload_records: 'Upload Medical Records',
    live_tracking: 'Live Patient Tracking',
    active_alerts: 'Active SOS Alerts',
    notifications: 'Notifications'
  },
  sw: {
    appName: 'Cloud Health Care Connect',
    welcome: 'Karibu tena',
    login: 'Ingia',
    register: 'Jisajili',
    email: 'Barua Pepe',
    password: 'Nywila',
    role: 'Chagua Jukumu',
    patient: 'Mgonjwa',
    doctor: 'Daktari',
    caretaker: 'Mlezi',
    admin: 'Msimamizi',
    sos: 'SOS DHARURA',
    appointments: 'Miadi',
    records: 'Rekodi za Matibabu',
    location: 'Fuatilia Mahali',
    consultation: 'Simu ya Video',
    logout: 'Ondoka',
    swahili: 'Kiswahili',
    english: 'Kiingereza',
    emergency_sent: 'Tahadhari ya SOS ya Dharura Imetumwa kwa Mlezi!',
    booking: 'Weka Miadi',
    availability: 'Weka Upatikanaji',
    patient_records: 'Rekodi za Wagonjwa',
    system_stats: 'Takwimu za Mfumo',
    user_management: 'Usimamizi wa Watumiaji',
    placeholder_email: 'Ingiza barua pepe yako',
    placeholder_password: 'Ingiza nywila yako',
    forgot_password: 'Umesahau Nywila?',
    not_verified: 'Tafadhali thibitisha barua pepe yako.',
    upload_records: 'Pakia Rekodi za Matibabu',
    live_tracking: 'Ufuatiliaji wa Moja kwa Moja wa Mgonjwa',
    active_alerts: 'Tahadhari Zinazofanya Kazi',
    notifications: 'Arifa'
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('chcc_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('chcc_lang') as Language) || 'en';
  });

  useEffect(() => {
    if (user) localStorage.setItem('chcc_user', JSON.stringify(user));
    else localStorage.removeItem('chcc_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('chcc_lang', language);
  }, [language]);

  const t = (key: string) => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <AppContext.Provider value={{ user, setUser, language, setLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}