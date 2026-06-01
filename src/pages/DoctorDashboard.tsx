import { useApp } from '../contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { 
  Users, 
  Calendar, 
  Clock, 
  Video, 
  FileText, 
  Settings,
  ChevronRight,
  UserCheck
} from 'lucide-react';

export default function DoctorDashboard() {
  const { t, user } = useApp();

  const toggleAvailability = () => {
    toast.success('Availability status updated');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dr. Dashboard</h1>
          <p className="text-slate-500">Welcome back, {user?.name}</p>
        </div>
        <Card className="bg-emerald-50 border-emerald-100 rounded-2xl">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="space-y-1">
              <Label className="text-emerald-900 font-bold">{t('availability')}</Label>
              <p className="text-xs text-emerald-600">You are currently visible to patients</p>
            </div>
            <Switch defaultChecked onCheckedChange={toggleAvailability} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Patients" value="1,284" icon={<Users className="w-5 h-5" />} color="text-blue-600" bg="bg-blue-50" />
        <StatCard title="Today's Appointments" value="8" icon={<Calendar className="w-5 h-5" />} color="text-purple-600" bg="bg-purple-50" />
        <StatCard title="Pending Records" value="5" icon={<FileText className="w-5 h-5" />} color="text-orange-600" bg="bg-orange-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-3xl border-slate-200 overflow-hidden shadow-sm">
            <CardHeader className="border-b border-slate-100 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold">Upcoming Appointments</CardTitle>
              <Button variant="ghost" size="sm" className="text-blue-600">View All</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {[
                  { name: 'John Doe', time: '10:30 AM', type: 'Video Consultation', status: 'Confirmed' },
                  { name: 'Jane Smith', time: '11:15 AM', type: 'Follow-up', status: 'Pending' },
                  { name: 'Robert Wilson', time: '02:00 PM', type: 'Routine Checkup', status: 'Confirmed' },
                ].map((apt, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500">
                        {apt.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{apt.name}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                           <Clock className="w-3 h-3" />
                           {apt.time} • {apt.type}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                       {apt.type === 'Video Consultation' && (
                         <Button size="icon" variant="outline" className="text-blue-600 rounded-full h-8 w-8">
                           <Video className="w-4 h-4" />
                         </Button>
                       )}
                       <Button size="sm" className="bg-slate-900 text-white rounded-lg px-4">Start</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-3xl border-slate-200 shadow-sm bg-gradient-to-b from-white to-slate-50">
             <CardHeader>
                <CardTitle className="text-lg font-bold">Quick Actions</CardTitle>
             </CardHeader>
             <CardContent className="space-y-3">
                <ActionButton icon={<UserCheck className="w-5 h-5" />} label={t('patient_records')} />
                <ActionButton icon={<Clock className="w-5 h-5" />} label="Manage Schedule" />
                <ActionButton icon={<Settings className="w-5 h-5" />} label="Profile Settings" />
             </CardContent>
          </Card>

          <Card className="rounded-3xl border-slate-200 bg-indigo-600 text-white overflow-hidden relative">
            <CardContent className="p-6">
               <Video className="w-12 h-12 mb-4 opacity-50" />
               <h3 className="text-xl font-bold mb-1">Telehealth Support</h3>
               <p className="text-indigo-100 text-sm mb-4">Integrated Zego SDK for high-quality video calls with patients.</p>
               <Button className="w-full bg-white text-indigo-600 hover:bg-indigo-50 font-bold">
                 Setup Hardware
               </Button>
            </CardContent>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, bg }: { title: string, value: string, icon: any, color: string, bg: string }) {
  return (
    <Card className="border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <CardContent className="p-6 flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className={`text-3xl font-black ${color}`}>{value}</p>
        </div>
        <div className={`${bg} ${color} p-4 rounded-2xl`}>
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

function ActionButton({ icon, label }: { icon: any, label: string }) {
  return (
    <Button variant="outline" className="w-full justify-between h-14 rounded-2xl border-slate-200 hover:bg-slate-50 text-slate-700">
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-bold">{label}</span>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-400" />
    </Button>
  );
}