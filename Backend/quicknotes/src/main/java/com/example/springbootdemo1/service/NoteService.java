package com.example.springbootdemo1.service;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.springbootdemo1.model.Note;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class NoteService {

    private final ObjectMapper mapper = new ObjectMapper();

    private final File file = new File("notes.json");

    private List<Note> notes = new ArrayList<>();

    private int idCounter = 1;


    public NoteService() {

        loadNotes();

        if(!notes.isEmpty()) {
            idCounter = notes.get(notes.size()-1).getId() + 1;
        }
    }


    // ADD NOTE
    public Note addNote(Note note) {

        note.setId(idCounter++);

        notes.add(note);

        saveNotes();

        return note;
    }


    // GET ALL NOTES
    public List<Note> getAllNotes(){

        List<Note> activeNotes = new ArrayList<>();

        for(Note note : notes) {

            if(!note.isDeleted()) {
                activeNotes.add(note);
            }
        }

        return activeNotes;
    }


    // DELETE TO TRASH
    public String deleteNote(int id) {

        for(Note note : notes) {

            if(note.getId() == id) {

                note.setDeleted(true);

                saveNotes();

                return "Moved to trash";
            }
        }

        return "Note not found";
    }


    // TRASH NOTES
    public List<Note> getTrash(){

        List<Note> trash = new ArrayList<>();

        for(Note note : notes){

            if(note.isDeleted()){
                trash.add(note);
            }
        }

        return trash;
    }



    // FAVORITE
    public String addToFavorites(Integer id){

        for(Note note : notes){

            if(note.getId().equals(id)){

                note.setFavorite(true);

                saveNotes();

                return "Note added to favourites Successfully";
            }
        }

        return "Note not found";
    }



    // GET FAVORITES
    public List<Note> getFavorites(){

        List<Note> favorites = new ArrayList<>();

        for(Note note : notes){

            if(Boolean.TRUE.equals(note.getFavorite())){

                favorites.add(note);
            }
        }

        return favorites;
    }



    // EDIT NOTE
    public String editNote(Integer id, Note updatedNote){

        for(Note note : notes){

            if(note.getId().equals(id)){

                note.setTitle(updatedNote.getTitle());

                note.setContent(updatedNote.getContent());

                saveNotes();

                return "Note updated successfully";
            }
        }

        return "Note not found";
    }



    // SAVE TO JSON FILE
    private void saveNotes(){

        try {

            mapper.writeValue(file, notes);

        } catch(IOException e){

            e.printStackTrace();
        }
    }



    // LOAD FROM JSON FILE
    private void loadNotes(){

        try {

            if(file.exists()) {

                notes = mapper.readValue(
                    file,
                    new TypeReference<List<Note>>() {}
                );
            }

        } catch(IOException e){

            e.printStackTrace();
        }
    }

}