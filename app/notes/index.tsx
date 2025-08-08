import { Link, useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { getNotes, Note } from '../../lib/storage';

export default function NotesListScreen() {
  const [notes, setNotes] = useState<Note[]>([]);

  const load = async () => {
    const data = await getNotes();
    setNotes(data.reverse());
  };

  useFocusEffect(
    React.useCallback(() => {
      load();
    }, [])
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>📒 Qeydlər</Text>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Link href={`/notes/${item.id}`} asChild>
            <TouchableOpacity
              style={{
                backgroundColor: '#f3f4f6',
                padding: 12,
                borderRadius: 8,
                marginBottom: 10,
              }}>
              <Text style={{ fontSize: 18 }}>{item.title}</Text>
              <Text style={{ color: '#6b7280' }}>{item.createdAt}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />

      <Link href="/notes/add" asChild>
        <TouchableOpacity
          style={{
            backgroundColor: '#10b981',
            padding: 14,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 16,
          }}>
          <Text style={{ color: 'white', fontSize: 16 }}>➕ Yeni Qeyd</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
