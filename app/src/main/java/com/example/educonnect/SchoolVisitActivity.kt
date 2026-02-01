package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.widget.Toolbar
import androidx.recyclerview.widget.RecyclerView

class SchoolVisitActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_school_visit)

        val toolbar: Toolbar = findViewById(R.id.toolbar)
        setSupportActionBar(toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        val recyclerView: RecyclerView = findViewById(R.id.school_visits_recycler_view)

        // Dummy data for school visits
        val schoolVisits = listOf(
            SchoolVisit("2024-09-10", "Parent-Teacher Meeting", "Scheduled"),
            SchoolVisit("2024-10-05", "Annual Sports Day", "Scheduled"),
            SchoolVisit("2024-11-15", "Science Exhibition", "Scheduled")
        )

        val adapter = SchoolVisitsAdapter(schoolVisits)
        recyclerView.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}