import { useState } from 'react';
import axios from 'axios';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const api = axios.create({ baseURL: 'http://localhost:3000/api' });

interface Todo {
  id: string;
  title: string;
  status: string;
  problem_desc?: string;
  ai_recommendation?: string;
}

function App() {
  const [title, setTitle] = useState('');
  const [problem, setProblem] = useState('');
  const [search, setSearch] = useState('');
  const queryClient = useQueryClient();

  const { data: todos, isLoading, isError } = useQuery({
    queryKey: ['todos', search],
    queryFn: async () => {
      const res = await api.get(`/todos?search=${search}`);
      return res.data as Todo[];
    }
  });

  const createMutation = useMutation({
    mutationFn: (newTodo: { title: string; problem_desc?: string }) => api.post('/todos', newTodo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      setTitle('');
      setProblem('');
    },
    onError: (err) => alert("Gagal menyimpan: " + err)
  });

  const updateMutation = useMutation({
    mutationFn: (todo: Todo) => 
      api.patch(`/todos/${todo.id}`, { status: todo.status === 'pending' ? 'completed' : 'pending' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] })
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/todos/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] })
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    createMutation.mutate({ title, problem_desc: problem });
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}> Fullstack AI Todo List</h1>
      
      <input 
        placeholder=" Cari tugas..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '12px', width: '100%', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box' }}
      />

      <form onSubmit={handleSubmit} style={{ background: '#f4f4f5', padding: '20px', borderRadius: '10px', marginBottom: '30px' }}>
        <div style={{ marginBottom: '10px' }}>
          <input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Mau mengerjakan apa?" 
            style={{ padding: '10px', width: '100%', marginBottom: '10px', boxSizing: 'border-box' }}
            required
          />
          <textarea 
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Ada kendala? Deskripsikan di sini, AI akan bantu cari solusi..."
            style={{ padding: '10px', width: '100%', height: '60px', boxSizing: 'border-box' }}
          />
        </div>
        <button 
          type="submit" 
          disabled={createMutation.isPending} 
          style={{ padding: '10px 20px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {createMutation.isPending ? 'Sedang Memproses AI...' : 'Tambah Tugas'}
        </button>
      </form>

      {isLoading ? <p>Sedang memuat data...</p> : isError ? <p style={{color: 'red'}}>Gagal koneksi ke Backend!</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {todos?.map((todo) => (
            <div key={todo.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', background: todo.status === 'completed' ? '#dcfce7' : 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ margin: 0, textDecoration: todo.status === 'completed' ? 'line-through' : 'none', color: todo.status === 'completed' ? '#888' : '#000' }}>
                  {todo.title}
                </h3>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => updateMutation.mutate(todo)} style={{ cursor: 'pointer', padding: '5px 10px' }}>
                    {todo.status === 'pending' ? '✅ Selesai' : '↩️ Batal'}
                  </button>
                  <button onClick={() => deleteMutation.mutate(todo.id)} style={{ cursor: 'pointer', padding: '5px 10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '3px' }}>
                    Hapus
                  </button>
                </div>
              </div>
              
              {todo.problem_desc && (
                <div style={{ background: '#eff6ff', padding: '10px', borderRadius: '5px', fontSize: '0.9em' }}>
                  <p style={{ margin: '0 0 5px 0', color: '#666' }}><strong>Masalah:</strong> {todo.problem_desc}</p>
                  <p style={{ margin: 0, color: '#1d4ed8' }}>
                    <strong> Saran AI:</strong> {todo.ai_recommendation || 'Sedang menunggu respons AI...'}
                  </p>
                </div>
              )}

            </div>
          ))}
          {todos?.length === 0 && <p style={{textAlign: 'center', color: '#888'}}>Belum ada tugas. Yuk buat baru!</p>}
        </div>
      )}
    </div>
  )
}

export default App