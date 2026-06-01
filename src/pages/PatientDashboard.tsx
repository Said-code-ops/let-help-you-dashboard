import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { 
  AlertCircle, 
  Calendar, 
  FileText, 
  MapPin, 
  Video, 
  Plus, 
  Clock,
  User,
  ArrowRight
} from 'lucide-react';

export default function PatientDashboard() {
  const { t, user } = useApp();
  const [activeTab, setActiveTab] = useState<'home' | 'sos' | 'records' | 'booking'>('home');

  const sendSOS = () => {
    toast.error(t('emergency_sent'), {
      duration: 5000,
      icon: <AlertCircle className="w-6 h-6 text-red-500" />
    });
  };

  const renderHome = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-1">Hello, {user?.name}!</h2>
          <p className="text-blue-100 opacity-90">How are you feeling today?</p>
          <div className="mt-6 flex gap-3">
             <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3 flex-1">
                <span className="text-xs uppercase font-bold opacity-70">Heart Rate</span>
                <p className="text-xl font-bold">72 BPM</p>
             </div>
             <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3 flex-1">
                <span className="text-xs uppercase font-bold opacity-70">Weight</span>
                <p className="text-xl font-bold">68 KG</p>
             </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={sendSOS}
          className="col-span-2 bg-red-500 hover:bg-red-600 text-white p-8 rounded-3xl flex flex-col items-center justify-center gap-3 shadow-lg shadow-red-200"
        >
          <AlertCircle className="w-12 h-12" />
          <span className="text-2xl font-black uppercase tracking-wider">{t('sos')}</span>
        </motion.button>

        <QuickAction 
          icon={<Calendar className="w-6 h-6 text-blue-500" />} 
          title={t('appointments')} 
          onClick={() => setActiveTab('booking')}
          color="bg-blue-50"
        />
        <QuickAction 
          icon={<FileText className="w-6 h-6 text-emerald-500" />} 
          title={t('records')} 
          onClick={() => setActiveTab('records')}
          color="bg-emerald-50"
        />
        <QuickAction 
          icon={<MapPin className="w-6 h-6 text-orange-500" />} 
          title={t('location')} 
          onClick={() => setActiveTab('sos')}
          color="bg-orange-50"
        />
        <QuickAction 
          icon={<Video className="w-6 h-6 text-purple-500" />} 
          title={t('consultation')} 
          onClick={() => toast.info('Joining video consultation room...')}
          color="bg-purple-50"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 px-1">Upcoming Appointments</h3>
        <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <User className="text-blue-600 w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900">Dr. Sarah Johnson</p>
                <p className="text-sm text-slate-500">Cardiologist • Tomorrow, 10:00 AM</p>
              </div>
              <Button size="sm" variant="ghost" className="text-blue-600 font-bold">Details</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderBooking = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <Button variant="ghost" size="icon" onClick={() => setActiveTab('home')} className="rounded-full">
           <ArrowRight className="rotate-180" />
        </Button>
        <h2 className="text-2xl font-bold">{t('booking')}</h2>
      </div>
      
      <div className="space-y-4">
        {['Dr. Sarah Johnson', 'Dr. Michael Chen', 'Dr. Amina Abdi'].map((doc, i) => (
          <Card key={i} className="border-slate-200 hover:border-blue-300 transition-colors rounded-2xl">
            <CardContent className="p-4 flex items-center gap-4">
               <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                 <User className="w-8 h-8 text-slate-400" />
               </div>
               <div className="flex-1">
                 <h4 className="font-bold text-slate-900">{doc}</h4>
                 <p className="text-sm text-slate-500">{i === 2 ? 'General Practitioner' : 'Specialist'}</p>
                 <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Available Today</span>
                 </div>
               </div>
               <Button className="bg-blue-600 font-bold">Book</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderRecords = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setActiveTab('home')} className="rounded-full">
             <ArrowRight className="rotate-180" />
          </Button>
          <h2 className="text-2xl font-bold">{t('records')}</h2>
        </div>
        <Button className="bg-blue-600 rounded-full gap-2">
          <Plus className="w-4 h-4" />
          {t('upload_records')}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          { name: 'Blood Test Results', date: 'Oct 12, 2023', type: 'PDF' },
          { name: 'X-Ray Chest', date: 'Sep 28, 2023', type: 'Image' },
          { name: 'Prescription - Flu', date: 'Aug 05, 2023', type: 'PDF' }
        ].map((file, i) => (
          <Card key={i} className="border-slate-200 rounded-2xl">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                <FileText className="text-slate-500 w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900">{file.name}</p>
                <p className="text-xs text-slate-500">{file.date} • {file.type}</p>
              </div>
              <Button variant="outline" size="sm">View</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSOS = () => (
    <div className="space-y-6">
       <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setActiveTab('home')} className="rounded-full">
             <ArrowRight className="rotate-180" />
          </Button>
          <h2 className="text-2xl font-bold">{t('location')}</h2>
      </div>

      <div className="bg-slate-200 w-full h-80 rounded-3xl flex items-center justify-center relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000')] bg-cover opacity-50 grayscale"></div>
         <div className="relative z-10 flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-600 rounded-full border-4 border-white shadow-lg animate-pulse flex items-center justify-center">
               <User className="text-white w-6 h-6" />
            </div>
            <p className="mt-2 font-bold text-slate-900 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-sm">You are here</p>
         </div>
      </div>

      <Card className="border-red-100 bg-red-50 rounded-3xl">
         <CardContent className="p-6">
            <h3 className="text-xl font-bold text-red-700 mb-2">Emergency Access</h3>
            <p className="text-red-600 text-sm mb-4">In case of emergency, press the SOS button below to alert your caretakers and emergency services with your exact location.</p>
            <Button onClick={sendSOS} className="w-full bg-red-600 hover:bg-red-700 text-white h-16 rounded-2xl font-black text-xl shadow-lg shadow-red-200">
               SEND SOS ALERT
            </Button>
         </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto pb-24">
      {activeTab === 'home' && renderHome()}
      {activeTab === 'booking' && renderBooking()}
      {activeTab === 'records' && renderRecords()}
      {activeTab === 'sos' && renderSOS()}

      {/* Mobile-friendly bottom navigation */}
      <div className="fixed bottom-6 left-4 right-4 bg-white/80 backdrop-blur-xl border border-slate-200 rounded-full px-6 py-3 flex justify-between items-center shadow-2xl z-40 max-w-2xl mx-auto">
        <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Calendar className="w-6 h-6" />} label="Home" />
        <NavButton active={activeTab === 'booking'} onClick={() => setActiveTab('booking')} icon={<Plus className="w-6 h-6" />} label="Book" />
        <NavButton active={activeTab === 'records'} onClick={() => setActiveTab('records')} icon={<FileText className="w-6 h-6" />} label="Docs" />
        <NavButton active={activeTab === 'sos'} onClick={() => setActiveTab('sos')} icon={<MapPin className="w-6 h-6" />} label="SOS" />
      </div>
    </div>
  );
}

function QuickAction({ icon, title, onClick, color }: { icon: any, title: string, onClick: () => void, color: string }) {
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${color} p-6 rounded-3xl flex flex-col items-center gap-3 shadow-sm border border-slate-100`}
    >
      {icon}
      <span className="font-bold text-slate-700 text-sm">{title}</span>
    </motion.button>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-blue-600 scale-110' : 'text-slate-400'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    </button>
  );
}