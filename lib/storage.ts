import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = 'notes';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export const getNotes = async (): Promise<Note[]> => {
  const data = await AsyncStorage.getItem(NOTES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveNotes = async (notes: Note[]) => {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const addNote = async (note: Note) => {
  const notes = await getNotes();
  notes.push(note);
  await saveNotes(notes);
};

export const deleteNote = async (id: string) => {
  const notes = await getNotes();
  const filtered = notes.filter(n => n.id !== id);
  await saveNotes(filtered);
};

export const getNoteById = async (id: string): Promise<Note | undefined> => {
  const notes = await getNotes();
  return notes.find(n => n.id === id);
};
