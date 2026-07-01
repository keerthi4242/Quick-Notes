package com.example.springbootdemo1.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.springbootdemo1.model.Note;
import com.example.springbootdemo1.service.NoteService;

@RestController
@RequestMapping("/notes")
@CrossOrigin(origins = "*")
public class NoteController {
     @Autowired
	private NoteService noteService;
     
	    
     @PostMapping
     public Note addNote(@RequestBody Note note) {
    	 return noteService.addNote(note);
     }
     @GetMapping
     public List<Note> getAllNotes() {
         return noteService.getAllNotes();
     }
     @DeleteMapping("/{id}")
     public String deleteNote(@PathVariable int id) {
         noteService.deleteNote(id);
         return "Note deleted successfully";
     }
     @GetMapping("/trash")
     public List<Note> getTrash() {

         return noteService.getTrash();
     }
	
     @PutMapping("/favorite/{id}")
     public String addToFavorites(@PathVariable Integer id) {

         return noteService.addToFavorites(id);
     }
     @GetMapping("/getfavorites")
     public List<Note> getFavorites() {

         return noteService.getFavorites();
     }
     @PutMapping("/{id}")
     public String editNote(@PathVariable Integer id,
                            @RequestBody Note updatedNote) {

         return noteService.editNote(id, updatedNote);
     }
}
