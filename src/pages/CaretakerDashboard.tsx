import { useApp } from '../contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  AlertTriangle, 
  MapPin, 
  Activity, 
  Heart,
  Phone,
  MessageCircle,
  Navigation
} from 'lucide-react';

export default function CaretakerDashboard() {
  const { t } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t('caretaker')} Panel</h1>
          <p className="text-slate-500">Monitoring 2 active patients</p>
        </div>
        <Badge className="bg-red-100 text-red-600 border-red-200 px-4 py-1.5 rounded-full flex gap-2 animate-pulse">
          <Activity className="w-4 h-4" />
          Live Monitoring Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Patient 1: John Doe (Normal) */}
        <Card className="rounded-[2.5rem] border-slate-200 shadow-sm overflow-hidden">
           <CardHeader className="bg-slate-50 border-b border-slate-100 p-6">
              <div className="flex justify-between items-start">
                 <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center font-black text-blue-600 text-xl">JD</div>
                    <div>
                       <CardTitle className="text-xl font-black">John Doe</CardTitle>
                       <p className="text-sm text-slate-500">Last synced: 2 mins ago</p>
                    </div>
                 </div>
                 <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100">Stable</Badge>
              </div>
           </CardHeader>
           <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-1">
                       <Heart className="w-4 h-4 text-red-500" />
                       <span className="text-xs font-bold text-slate-500 uppercase">Heart Rate</span>
                    </div>
                    <p className="text-2xl font-black text-slate-900">72 <span className="text-sm font-normal text-slate-400">BPM</span></p>
                 </div>
                 <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-1">
                       <Activity className="w-4 h-4 text-blue-500" />
                       <span className="text-xs font-bold text-slate-500 uppercase">Steps</span>
                    </div>
                    <p className="text-2xl font-black text-slate-900">4,281</p>
                 </div>
              </div>

              <div className="space-y-3">
                 <div className="flex justify-between items-center px-1">
                    <span className="text-sm font-bold text-slate-700">Current Location</span>
                    <Button variant="ghost" size="sm" className="text-blue-600 text-xs gap-1">
                       <Navigation className="w-3 h-3" />
                       Open Maps
                    </Button>
                 </div>
                 <div className="bg-slate-200 h-40 rounded-3xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000')] bg-cover opacity-60"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="bg-white p-2 rounded-full shadow-xl border-2 border-blue-500 scale-75 group-hover:scale-100 transition-transform">
                          <div className="bg-blue-600 w-3 h-3 rounded-full"></div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="flex gap-3">
                 <Button className="flex-1 bg-slate-900 rounded-2xl h-12 font-bold gap-2">
                    <Phone className="w-4 h-4" /> Call
                 </Button>
                 <Button variant="outline" className="flex-1 rounded-2xl h-12 font-bold gap-2">
                    <MessageCircle className="w-4 h-4" /> Message
                 </Button>
              </div>
           </CardContent>
        </Card>

        {/* Patient 2: Jane Smith (SOS ALERT) */}
        <Card className="rounded-[2.5rem] border-red-200 shadow-xl shadow-red-50 overflow-hidden ring-4 ring-red-50">
           <CardHeader className="bg-red-50 border-b border-red-100 p-6">
              <div className="flex justify-between items-start">
                 <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center font-black text-red-600 text-xl">JS</div>
                    <div>
                       <CardTitle className="text-xl font-black">Jane Smith</CardTitle>
                       <p className="text-sm text-red-500 font-bold animate-pulse">EMERGENCY ALERT</p>
                    </div>
                 </div>
                 <Badge className="bg-red-600 text-white border-none animate-bounce">SOS ACTIVE</Badge>
              </div>
           </CardHeader>
           <CardContent className="p-6 space-y-6">
              <div className="bg-red-100/50 p-6 rounded-3xl border border-red-200 flex items-center gap-4">
                 <AlertTriangle className="w-10 h-10 text-red-600" />
                 <div>
                    <p className="font-black text-red-900 leading-tight">Emergency SOS Triggered!</p>
                    <p className="text-sm text-red-700">Triggered 45 seconds ago</p>
                 </div>
              </div>

              <div className="space-y-3">
                 <div className="flex justify-between items-center px-1">
                    <span className="text-sm font-bold text-slate-700">Last Known Location</span>
                    <Button onClick={() => toast.info('Routing to patient location...')} className="bg-red-600 text-white text-xs gap-1 rounded-full h-8 px-4">
                       <Navigation className="w-3 h-3" />
                       GET DIRECTIONS
                    </Button>
                 </div>
                 <div className="bg-slate-200 h-40 rounded-3xl relative overflow-hidden border-2 border-red-300">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000')] bg-cover opacity-60"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="bg-red-600 p-3 rounded-full shadow-2xl border-4 border-white animate-ping"></div>
                       <div className="absolute bg-red-600 p-2 rounded-full shadow-2xl border-2 border-white">
                          <MapPin className="text-white w-4 h-4" />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="flex flex-col gap-3">
                 <Button className="w-full bg-red-600 hover:bg-red-700 rounded-2xl h-14 font-black text-lg shadow-lg shadow-red-200">
                    CALL EMERGENCY SERVICES
                 </Button>
                 <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50 rounded-2xl h-12 font-bold">
                    I AM RESPONDING
                 </Button>
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}