import { useApp } from '../contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  ShieldCheck, 
  Activity, 
  Database,
  Search,
  MoreVertical,
  ArrowUpRight,
  TrendingUp,
  UserPlus
} from 'lucide-react';

export default function AdminDashboard() {
  const { t } = useApp();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Admin</h1>
          <p className="text-slate-500 font-medium">Cloud Health Care Connect Master Control</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="rounded-2xl font-bold border-slate-200">
              Export Logs
           </Button>
           <Button className="bg-blue-600 rounded-2xl font-bold gap-2">
              <UserPlus className="w-4 h-4" /> Add User
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="8,492" trend="+12%" icon={<Users className="w-6 h-6" />} color="blue" />
        <StatCard title="Active SOS" value="2" trend="Critical" icon={<ShieldCheck className="w-6 h-6" />} color="red" />
        <StatCard title="System Health" value="99.9%" trend="Stable" icon={<Activity className="w-6 h-6" />} color="emerald" />
        <StatCard title="Database Size" value="1.2 TB" trend="+45GB" icon={<Database className="w-6 h-6" />} color="slate" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-[2.5rem] border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 p-6 flex flex-row items-center justify-between">
            <CardTitle className="font-black text-xl">Recent Activity Logs</CardTitle>
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <input 
                  type="text" 
                  placeholder="Filter logs..." 
                  className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 ring-blue-500/20"
               />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-widest border-y border-slate-100">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Action</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { user: 'Dr. Sarah Johnson', role: 'Doctor', action: 'Uploaded Record', time: '2 mins ago' },
                  { user: 'John Doe', role: 'Patient', action: 'Booked Appointment', time: '15 mins ago' },
                  { user: 'Alice Care', role: 'Caretaker', action: 'SOS Acknowledged', time: '1 hour ago' },
                  { user: 'Dr. Michael Chen', role: 'Doctor', action: 'Video Consultation', time: '2 hours ago' },
                  { user: 'System', role: 'Automated', action: 'Database Backup', time: '4 hours ago' },
                ].map((log, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 font-bold text-slate-900">{log.user}</td>
                    <td className="px-6 py-4">
                       <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${
                          log.role === 'Doctor' ? 'bg-purple-100 text-purple-700' :
                          log.role === 'Patient' ? 'bg-blue-100 text-blue-700' :
                          'bg-slate-100 text-slate-700'
                       }`}>
                          {log.role}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{log.action}</td>
                    <td className="px-6 py-4 text-slate-400 text-xs">{log.time}</td>
                    <td className="px-6 py-4 text-right">
                       <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="w-4 h-4" />
                       </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="space-y-6">
           <Card className="rounded-[2.5rem] bg-slate-900 text-white border-none shadow-xl overflow-hidden relative">
              <CardContent className="p-8">
                 <div className="flex justify-between items-start mb-6">
                    <div className="bg-white/10 p-3 rounded-2xl">
                       <Activity className="w-6 h-6" />
                    </div>
                    <ArrowUpRight className="text-emerald-400" />
                 </div>
                 <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">System Uptime</h3>
                 <p className="text-4xl font-black mb-4">99.998%</p>
                 <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 w-[99%]" />
                 </div>
              </CardContent>
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
           </Card>

           <Card className="rounded-[2.5rem] border-slate-200 shadow-sm">
              <CardHeader>
                 <CardTitle className="text-lg font-black">User Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <DistItem label="Patients" value="65%" color="bg-blue-500" />
                 <DistItem label="Doctors" value="20%" color="bg-purple-500" />
                 <DistItem label="Caretakers" value="12%" color="bg-orange-500" />
                 <DistItem label="Admins" value="3%" color="bg-slate-500" />
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon, color }: { title: string, value: string, trend: string, icon: any, color: string }) {
  const colorMap: any = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    slate: 'bg-slate-50 text-slate-600 border-slate-100'
  };

  return (
    <Card className={`border ${colorMap[color]} rounded-[2rem] shadow-sm`}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-3 rounded-2xl bg-white shadow-sm border border-slate-100`}>
            {icon}
          </div>
          <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${
             trend === 'Critical' ? 'bg-red-600 text-white' : 'bg-white/50 border border-slate-200'
          }`}>
             {trend}
          </span>
        </div>
        <p className="text-sm font-bold opacity-70 mb-1">{title}</p>
        <p className="text-3xl font-black tracking-tight">{value}</p>
      </CardContent>
    </Card>
  );
}

function DistItem({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div className="space-y-1.5">
       <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
          <span>{label}</span>
          <span>{value}</span>
       </div>
       <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full ${color}`} style={{ width: value }} />
       </div>
    </div>
  );
}