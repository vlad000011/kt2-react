import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Search, Trash, Plus } from "lucide-react";

export default function NotebookApp() {
  const [notes, setNotes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  // Создать новую заметку
  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: `Заметка ${notes.length + 1}`,
      text: "",
    };
    setNotes([...notes, newNote]);
    setSelectedId(newNote.id);
    setText("");
  };

  // Удалить заметку
  const deleteNote = (id) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    if (selectedId === id) {
      setSelectedId(null);
      setText("");
    }
  };

  // Выбрать заметку из списка
  const selectNote = (id) => {
    const note = notes.find((n) => n.id === id);
    setSelectedId(id);
    setText(note.text);
  };

  // Обновить текст заметки
  const updateText = (value) => {
    setText(value);
    setNotes(
      notes.map((n) =>
        n.id === selectedId ? { ...n, text: value } : n
      )
    );
  };

  // Поиск заметок
  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-6">
      <Card className="w-full max-w-5xl flex shadow-xl">
        {/* Левая панель — список заметок */}
        <div className="w-1/3 border-r bg-white p-4 flex flex-col">
          <div className="flex mb-4 space-x-2">
            <Input
              placeholder="Поиск..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-grow"
            />
            <Button onClick={addNote}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="overflow-y-auto flex-grow space-y-1">
            {filteredNotes.length ? (
              filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className={`flex justify-between items-center p-2 rounded-lg cursor-pointer ${
                    selectedId === note.id
                      ? "bg-blue-100"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => selectNote(note.id)}
                >
                  <span className="truncate">{note.title}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNote(note.id);
                    }}
                  >
                    <Trash className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm">Нет заметок</p>
            )}
          </div>
        </div>

        {/* Правая панель — текстовое поле */}
        <CardContent className="flex-1 p-4">
          {selectedId ? (
            <Textarea
              className="w-full h-[70vh] text-base"
              value={text}
              onChange={(e) => updateText(e.target.value)}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              Выберите заметку или создайте новую
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
