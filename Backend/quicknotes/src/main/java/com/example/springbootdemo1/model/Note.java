package com.example.springbootdemo1.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Note {
     private Integer id;
     private String title;
     private String content;
     private Boolean deleted=false;
     private Boolean favorite = false;
     private String folder;
     public boolean isDeleted() {
         return deleted;
     }

     public void setDeleted(boolean deleted) {
         this.deleted = deleted;
     }
     public Boolean getFavorite() {
    	    return favorite;
    	}

    	public void setFavorite(Boolean favorite) {
    	    this.favorite = favorite;
    	}
     
}
