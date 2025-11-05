import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Moon, LogOut, Plus, Trash2, Edit2, Settings } from 'lucide-react';
import { toast } from 'sonner';

interface Poem {
  id: string;
  title: string;
  content: string;
  date: string;
}

export default function Home() {
  const { isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [poems, setPoems] = useState<Poem[]>([]);
  const [isAddingPoem, setIsAddingPoem] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: '', content: '' });

  // Redirecionar para login se não autenticado
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/login');
    }
  }, [isAuthenticated, setLocation]);

  // Carregar poemas do localStorage
  useEffect(() => {
    const stored = localStorage.getItem('poemas-list');
    if (stored) {
      try {
        setPoems(JSON.parse(stored));
      } catch (e) {
        console.error('Erro ao carregar poemas:', e);
      }
    }
  }, []);

  // Salvar poemas no localStorage
  const savePoems = (updatedPoems: Poem[]) => {
    setPoems(updatedPoems);
    localStorage.setItem('poemas-list', JSON.stringify(updatedPoems));
  };

  const handleAddPoem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error('Preencha título e conteúdo');
      return;
    }

    if (editingId) {
      // Editar poema existente
      const updated = poems.map(p =>
        p.id === editingId
          ? { ...p, title: formData.title, content: formData.content }
          : p
      );
      savePoems(updated);
      toast.success('Poema atualizado!');
      setEditingId(null);
    } else {
      // Adicionar novo poema
      const newPoem: Poem = {
        id: Date.now().toString(),
        title: formData.title,
        content: formData.content,
        date: new Date().toLocaleDateString('pt-BR'),
      };
      savePoems([newPoem, ...poems]);
      toast.success('Poema adicionado!');
    }

    setFormData({ title: '', content: '' });
    setIsAddingPoem(false);
  };

  const handleEdit = (poem: Poem) => {
    setFormData({ title: poem.title, content: poem.content });
    setEditingId(poem.id);
    setIsAddingPoem(true);
  };

  const handleDelete = (id: string) => {
    const updated = poems.filter(p => p.id !== id);
    savePoems(updated);
    toast.success('Poema deletado');
  };

  const handleLogout = () => {
    logout();
    setLocation('/login');
    toast.success('Desconectado com sucesso');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Moon className="w-8 h-8 text-yellow-400" />
            <div>
              <h1 className="text-2xl font-bold text-white">Banco de Poemas</h1>
              <p className="text-sm text-slate-400">Eduardo</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setLocation('/settings')}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Seção de Adicionar Poema */}
        {!isAddingPoem && (
          <div className="mb-8">
            <Button
              onClick={() => setIsAddingPoem(true)}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" />
              Novo Poema
            </Button>
          </div>
        )}

        {/* Formulário de Adição/Edição */}
        {isAddingPoem && (
          <Card className="bg-slate-800 border-slate-700 mb-8 p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingId ? 'Editar Poema' : 'Novo Poema'}
            </h2>
            <form onSubmit={handleAddPoem} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Título
                </label>
                <Input
                  type="text"
                  placeholder="Título do poema"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Conteúdo
                </label>
                <textarea
                  placeholder="Digite seu poema aqui..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={8}
                  className="w-full bg-slate-700 border border-slate-600 text-white placeholder-slate-500 rounded-md p-3 focus:outline-none focus:border-yellow-400"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold"
                >
                  {editingId ? 'Atualizar' : 'Adicionar'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setIsAddingPoem(false);
                    setEditingId(null);
                    setFormData({ title: '', content: '' });
                  }}
                  variant="outline"
                  className="border-slate-600 text-slate-300"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Lista de Poemas */}
        <div className="space-y-4">
          {poems.length === 0 ? (
            <Card className="bg-slate-800 border-slate-700 p-8 text-center">
              <Moon className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">
                Nenhum poema ainda. Crie seu primeiro poema sob a luz da lua! 🌙
              </p>
            </Card>
          ) : (
            poems.map((poem) => (
              <Card
                key={poem.id}
                className="bg-slate-800 border-slate-700 p-6 hover:border-yellow-400/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white">{poem.title}</h3>
                    <p className="text-sm text-slate-400">{poem.date}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleEdit(poem)}
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(poem.id)}
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-red-400 hover:bg-red-950"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-slate-300 whitespace-pre-wrap">{poem.content}</p>
              </Card>
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-800/50 mt-12 py-6">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>Banco de Poemas de Eduardo - Sob a luz da Lua 🌙</p>
        </div>
      </footer>
    </div>
  );
}
