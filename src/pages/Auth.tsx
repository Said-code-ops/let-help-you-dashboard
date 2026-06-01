import { useState } from 'react';
import { useApp, Role } from '../contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

export default function Auth() {
  const { setUser, t, language, setLanguage } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<Role>('Patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      toast.error('Please fill all fields');
      return;
    }

    // Mock Login/Registration
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: isLogin ? (role === 'Patient' ? 'John Doe' : role === 'Doctor' ? 'Dr. Smith' : role === 'Caretaker' ? 'Alice Care' : 'Admin User') : name,
      email,
      role
    };

    toast.success(isLogin ? 'Login successful' : 'Account created. Please verify your email.');
    setUser(mockUser);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="absolute top-4 right-4">
         <Button 
            variant="ghost" 
            onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
            className="text-slate-600"
          >
            {language === 'en' ? 'Kiswahili' : 'English'}
          </Button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/37e09601-0899-42de-93e4-b701ad9196f6/1780344159405_1735727567959.jpg" 
            alt="Cloud Health Care Connect" 
            className="w-24 h-24 mx-auto rounded-3xl shadow-lg mb-4"
          />
          <h1 className="text-2xl font-bold text-slate-900">{t('appName')}</h1>
          <p className="text-slate-500 mt-2">{isLogin ? t('welcome') : 'Create your secure account'}</p>
        </div>

        <Card className="border-slate-200 shadow-xl overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100">
            <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
              <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isLogin ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {t('login')}
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isLogin ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {t('register')}
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>{t('role')}</Label>
                <Select value={role} onValueChange={(v: Role) => setRole(v)}>
                  <SelectTrigger className="h-12 border-slate-200 bg-slate-50/50 focus:bg-white transition-colors">
                    <SelectValue placeholder={t('role')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Patient">{t('patient')}</SelectItem>
                    <SelectItem value="Doctor">{t('doctor')}</SelectItem>
                    <SelectItem value="Caretaker">{t('caretaker')}</SelectItem>
                    <SelectItem value="Admin">{t('admin')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input 
                    placeholder="Enter your full name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 border-slate-200 bg-slate-50/50 focus:bg-white transition-colors"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>{t('email')}</Label>
                <Input 
                  type="email" 
                  placeholder={t('placeholder_email')} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 border-slate-200 bg-slate-50/50 focus:bg-white transition-colors"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>{t('password')}</Label>
                  {isLogin && (
                    <button type="button" className="text-xs text-blue-600 hover:underline font-medium">
                      {t('forgot_password')}
                    </button>
                  )}
                </div>
                <Input 
                  type="password" 
                  placeholder={t('placeholder_password')} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 border-slate-200 bg-slate-50/50 focus:bg-white transition-colors"
                />
              </div>

              <Button type="submit" className="w-full h-12 text-lg font-bold bg-blue-600 hover:bg-blue-700 shadow-md mt-4 transition-transform active:scale-[0.98]">
                {isLogin ? t('login') : t('register')}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <div className="mt-8 text-center text-xs text-slate-400 font-medium">
          Secure Multi-Role Authentication powered by CHCC
        </div>
      </motion.div>
    </div>
  );
}