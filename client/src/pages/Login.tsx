import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Moon, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

export default function Login() {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simular um pequeno delay para melhor UX
    await new Promise(resolve => setTimeout(resolve, 300));

    if (login(password)) {
      toast.success('Bem-vindo ao Banco de Poemas!');
      setLocation('/');
    } else {
      toast.error('Senha incorreta. Tente novamente.');
      setPassword('');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Efeito de fundo com lua */}
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-yellow-300 opacity-10 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-blue-400 opacity-5 blur-3xl"></div>

      {/* Estrelas decorativas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-1 h-1 bg-white rounded-full opacity-60"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-white rounded-full opacity-40"></div>
        <div className="absolute bottom-40 left-1/4 w-1 h-1 bg-white rounded-full opacity-50"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white rounded-full opacity-70"></div>
        <div className="absolute bottom-1/3 right-20 w-1 h-1 bg-white rounded-full opacity-45"></div>
      </div>

      {/* Card de login */}
      <Card className="w-full max-w-md bg-slate-800 border-slate-700 shadow-2xl relative z-10">
        <div className="p-8">
          {/* Header com ícone da lua */}
          <div className="flex flex-col items-center mb-8">
            <div className="mb-4 p-3 bg-yellow-400 rounded-full">
              <Moon className="w-8 h-8 text-slate-900" />
            </div>
            <h1 className="text-3xl font-bold text-white">
              Meus Poemas
            </h1>
            <p className="text-slate-400 text-sm mt-2 text-center">
              Eduardo
            </p>
          </div>

          {/* Descrição */}
          <p className="text-slate-300 text-center text-sm mb-8">
            Entre no seu banco de poemas sob a luz da lua
          </p>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                Senha
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite a senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  autoComplete="current-password"
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-yellow-400 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300 disabled:opacity-50"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading || !password}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold"
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          {/* Dica */}
          <p className="text-slate-500 text-xs text-center mt-6">
            Dica: Pense na lua... 🌙
          </p>
        </div>
      </Card>
    </div>
  );
}
