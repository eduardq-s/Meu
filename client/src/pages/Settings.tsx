import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Moon, ArrowLeft, Save, Github } from 'lucide-react';
import { toast } from 'sonner';

export default function Settings() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [githubToken, setGithubToken] = useState('');
  const [githubRepo, setGithubRepo] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Redirecionar para login se não autenticado
  if (!isAuthenticated) {
    setLocation('/login');
    return null;
  }

  // Carregar configurações salvas
  const loadSettings = () => {
    const saved = localStorage.getItem('poemas-github-config');
    if (saved) {
      try {
        const config = JSON.parse(saved);
        setGithubRepo(config.repo || '');
        // Não carregamos o token do localStorage por segurança
      } catch (e) {
        console.error('Erro ao carregar configurações:', e);
      }
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!githubToken.trim()) {
      toast.error('Token do GitHub é obrigatório');
      return;
    }

    if (!githubRepo.trim()) {
      toast.error('Repositório do GitHub é obrigatório');
      return;
    }

    setIsSaving(true);

    try {
      // Simular validação do token
      await new Promise(resolve => setTimeout(resolve, 500));

      // Salvar configurações
      localStorage.setItem('poemas-github-config', JSON.stringify({
        repo: githubRepo,
        // Nota: Em produção, usar um serviço seguro para armazenar tokens
      }));

      // Armazenar token em sessionStorage (mais seguro que localStorage)
      sessionStorage.setItem('poemas-github-token', githubToken);

      toast.success('Configurações salvas com sucesso!');
      setGithubToken('');
    } catch (err) {
      toast.error('Erro ao salvar configurações');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Moon className="w-8 h-8 text-yellow-400" />
            <div>
              <h1 className="text-2xl font-bold text-white">Configurações - Meus Poemas</h1>
              <p className="text-sm text-slate-400">Eduardo</p>
            </div>
          </div>
          <Button
            onClick={() => setLocation('/')}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Github className="w-6 h-6 text-yellow-400" />
            <h2 className="text-2xl font-bold text-white">Integração com GitHub</h2>
          </div>

          <p className="text-slate-300 mb-6">
            Configure sua integração com GitHub para sincronizar seus poemas automaticamente com um repositório privado.
          </p>

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Repositório GitHub
              </label>
              <Input
                type="text"
                placeholder="usuario/seu-repositorio"
                value={githubRepo}
                onChange={(e) => setGithubRepo(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
              />
              <p className="text-xs text-slate-400 mt-2">
                Formato: usuario/nome-do-repositorio
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                GitHub Personal Access Token
              </label>
              <Input
                type="password"
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                value={githubToken}
                onChange={(e) => setGithubToken(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
              />
              <p className="text-xs text-slate-400 mt-2">
                Crie um token em{' '}
                <a
                  href="https://github.com/settings/tokens"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:underline"
                >
                  GitHub Settings
                </a>
                {' '}com permissão de escrita em repositórios.
              </p>
            </div>

            <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">Como configurar:</h3>
              <ol className="text-sm text-slate-300 space-y-2 list-decimal list-inside">
                <li>Crie um repositório privado no GitHub</li>
                <li>Gere um Personal Access Token com permissão de escrita</li>
                <li>Cole o token e o nome do repositório aqui</li>
                <li>Seus poemas serão sincronizados automaticamente</li>
              </ol>
            </div>

            <Button
              type="submit"
              disabled={isSaving}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Salvando...' : 'Salvar Configurações'}
            </Button>
          </form>
        </Card>

        {/* Informações de Segurança */}
        <Card className="bg-slate-800 border-slate-700 p-6 mt-6">
          <h3 className="text-lg font-bold text-white mb-4">Segurança</h3>
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Tokens:</strong> Seus tokens são armazenados em sessionStorage (memória) e não em localStorage. Eles serão perdidos ao fechar a aba do navegador.
            </p>
            <p>
              <strong>Recomendação:</strong> Use um token com escopo limitado e revogue-o regularmente.
            </p>
            <p>
              <strong>Backup:</strong> Sempre mantenha um backup de seus poemas em um local seguro.
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}
