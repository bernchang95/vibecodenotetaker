import React, { useState, useEffect } from 'react';
import { supabase, Note } from '../lib/supabase';
import { LogOut, Plus, Trash2, Edit2, Save, X, Sparkles } from 'lucide-react';

interface NotesDashboardProps {
  onLogout: () => void;
}

export default function NotesDashboard({ onLogout }: NotesDashboardProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    fetchNotes();
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUserEmail(user.email || '');
    }
  };

  const fetchNotes = async () => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (err) {
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase
        .from('notes')
        .insert([{ content: newNote, user_id: user.id }]);

      if (error) throw error;
      setNewNote('');
      fetchNotes();
    } catch (err) {
      console.error('Error creating note:', err);
    }
  };

  const updateNote = async (id: string) => {
    try {
      const { error } = await supabase
        .from('notes')
        .update({ content: editContent })
        .eq('id', id);

      if (error) throw error;
      setEditingId(null);
      setEditContent('');
      fetchNotes();
    } catch (err) {
      console.error('Error updating note:', err);
    }
  };

  const deleteNote = async (id: string) => {
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchNotes();
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  const colors = ['#FF6F61', '#6B5B95', '#88B04B', '#F7CAC9'];
  const shapes = ['rounded-3xl', 'rounded-2xl', 'rounded-xl'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7CAC9] via-[#88B04B] to-[#6B5B95] p-4 md:p-8 relative overflow-hidden">
      {/* Memphis Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-[#FF6F61] rounded-full opacity-20"></div>
        <div className="absolute top-1/4 right-20 w-32 h-32 bg-[#6B5B95] transform rotate-45 opacity-20"></div>
        <div className="absolute bottom-40 left-1/3 w-48 h-48 border-8 border-[#88B04B] rounded-full opacity-20"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-[#F7CAC9] transform rotate-12 opacity-30"></div>
        
        {/* Zigzag patterns */}
        <svg className="absolute top-10 right-10 w-64 h-32 opacity-20" viewBox="0 0 100 50">
          <polyline points="0,25 10,10 20,25 30,10 40,25 50,10 60,25 70,10 80,25 90,10 100,25" 
                    fill="none" stroke="#FF6F61" strokeWidth="6"/>
        </svg>
        <svg className="absolute bottom-20 left-20 w-48 h-24 opacity-20" viewBox="0 0 100 50">
          <polyline points="0,25 10,40 20,25 30,40 40,25 50,40 60,25 70,40 80,25 90,40 100,25" 
                    fill="none" stroke="#6B5B95" strokeWidth="6"/>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-8 border-8 border-[#FF6F61] relative">
          <div className="absolute -top-3 -left-3 w-16 h-16 bg-[#88B04B] rounded-full"></div>
          <div className="absolute -top-3 -right-3 w-16 h-16 bg-[#6B5B95] transform rotate-45"></div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF6F61] to-[#6B5B95] rounded-2xl flex items-center justify-center transform rotate-6 shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-[#6B5B95]">Notes Vault</h1>
                <p className="text-[#FF6F61] font-semibold text-lg">{userEmail}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 bg-[#FF6F61] text-white font-bold rounded-2xl hover:bg-[#6B5B95] transition-colors shadow-lg border-4 border-[#6B5B95]"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>

        {/* Create Note Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-8 border-8 border-[#88B04B] relative">
          <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#F7CAC9] rounded-full"></div>
          <div className="absolute -bottom-3 -left-3 w-12 h-12 bg-[#FF6F61] transform rotate-45"></div>
          
          <form onSubmit={createNote} className="flex gap-4">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Write your note here..."
              className="flex-1 p-4 border-4 border-[#6B5B95] rounded-2xl focus:outline-none focus:border-[#FF6F61] transition-colors resize-none h-24 text-lg font-medium"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-[#88B04B] to-[#6B5B95] text-white font-bold rounded-2xl hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center gap-2 border-4 border-[#6B5B95]"
            >
              <Plus className="w-6 h-6" />
              Add Note
            </button>
          </form>
        </div>

        {/* Notes Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-16 h-16 border-8 border-[#FF6F61] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : notes.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center border-8 border-[#F7CAC9]">
            <div className="w-24 h-24 bg-[#88B04B] rounded-full mx-auto mb-6 flex items-center justify-center transform rotate-12">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            <p className="text-3xl font-bold text-[#6B5B95]">No notes yet!</p>
            <p className="text-xl text-[#FF6F61] mt-2 font-semibold">Create your first note above</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note, index) => {
              const color = colors[index % colors.length];
              const shape = shapes[index % shapes.length];
              const isEditing = editingId === note.id;

              return (
                <div
                  key={note.id}
                  className={`bg-white ${shape} shadow-xl p-6 border-6 hover:shadow-2xl transform hover:-translate-y-2 transition-all relative`}
                  style={{ borderColor: color, borderWidth: '6px' }}
                >
                  {/* Decorative corner */}
                  <div 
                    className="absolute -top-3 -right-3 w-10 h-10 rounded-full"
                    style={{ backgroundColor: color }}
                  ></div>

                  {isEditing ? (
                    <div className="space-y-4">
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full p-3 border-4 rounded-xl focus:outline-none focus:border-[#FF6F61] transition-colors resize-none h-32 text-lg font-medium"
                        style={{ borderColor: color }}
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateNote(note.id)}
                          className="flex-1 px-4 py-2 bg-[#88B04B] text-white font-bold rounded-xl hover:bg-[#6B5B95] transition-colors flex items-center justify-center gap-2 border-4 border-[#6B5B95]"
                        >
                          <Save className="w-4 h-4" />
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="flex-1 px-4 py-2 bg-[#FF6F61] text-white font-bold rounded-xl hover:bg-[#6B5B95] transition-colors flex items-center justify-center gap-2 border-4 border-[#6B5B95]"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-gray-800 mb-4 whitespace-pre-wrap text-lg font-medium leading-relaxed">
                        {note.content}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t-4" style={{ borderColor: color }}>
                        <span className="text-sm font-semibold" style={{ color }}>
                          {new Date(note.created_at).toLocaleDateString()}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(note)}
                            className="p-2 rounded-xl hover:bg-gray-100 transition-colors border-3"
                            style={{ borderColor: color, borderWidth: '3px' }}
                          >
                            <Edit2 className="w-5 h-5" style={{ color }} />
                          </button>
                          <button
                            onClick={() => deleteNote(note.id)}
                            className="p-2 bg-[#FF6F61] text-white rounded-xl hover:bg-[#6B5B95] transition-colors border-3 border-[#6B5B95]"
                            style={{ borderWidth: '3px' }}
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
