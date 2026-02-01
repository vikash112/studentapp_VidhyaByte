package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.widget.Toolbar
import androidx.recyclerview.widget.RecyclerView

class SyllabusPageActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_syllabus_page)

        val toolbar: Toolbar = findViewById(R.id.toolbar)
        setSupportActionBar(toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        val recyclerView: RecyclerView = findViewById(R.id.syllabus_recycler_view)

        // Dummy data for the syllabus
        val syllabus = listOf(
            Syllabus("Mathematics", "Algebra, Geometry, Trigonometry"),
            Syllabus("Science", "Physics, Chemistry, Biology"),
            Syllabus("History", "Ancient, Medieval, Modern"),
            Syllabus("English", "Grammar, Literature, Composition"),
            Syllabus("Art", "Drawing, Painting, Sculpture")
        )

        val adapter = SyllabusAdapter(syllabus)
        recyclerView.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}