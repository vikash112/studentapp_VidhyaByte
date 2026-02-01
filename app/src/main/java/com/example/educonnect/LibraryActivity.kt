package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.widget.Toolbar
import androidx.recyclerview.widget.RecyclerView

class LibraryActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_library)

        val toolbar: Toolbar = findViewById(R.id.toolbar)
        setSupportActionBar(toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        val recyclerView: RecyclerView = findViewById(R.id.books_recycler_view)

        // Dummy data for the books
        val books = listOf(
            Book("The Lord of the Rings", "J.R.R. Tolkien", "https://covers.openlibrary.org/b/id/10309132-L.jpg", "2024-08-15"),
            Book("The Hitchhiker's Guide to the Galaxy", "Douglas Adams", "https://covers.openlibrary.org/b/id/9163889-L.jpg", "2024-08-20"),
            Book("Pride and Prejudice", "Jane Austen", "https://covers.openlibrary.org/b/id/8478491-L.jpg", "2024-08-22"),
            Book("To Kill a Mockingbird", "Harper Lee", "https://covers.openlibrary.org/b/id/8264109-L.jpg", "2024-08-25"),
            Book("1984", "George Orwell", "https://covers.openlibrary.org/b/id/8267230-L.jpg", "2024-09-01")
        )

        val adapter = BooksAdapter(books)
        recyclerView.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}