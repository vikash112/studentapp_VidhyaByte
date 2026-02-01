package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.widget.Toolbar
import androidx.recyclerview.widget.RecyclerView

class TimeTablePageActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_time_table_page)

        val toolbar: Toolbar = findViewById(R.id.toolbar)
        setSupportActionBar(toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        val recyclerView: RecyclerView = findViewById(R.id.time_table_recycler_view)

        // Dummy data for the timetable
        val timeTable = listOf(
            TimeTable("Mathematics", "Mr. Smith", "9:00 AM - 10:00 AM"),
            TimeTable("Science", "Ms. Jones", "10:00 AM - 11:00 AM"),
            TimeTable("History", "Mr. Brown", "11:00 AM - 12:00 PM"),
            TimeTable("English", "Ms. Davis", "1:00 PM - 2:00 PM"),
            TimeTable("Art", "Ms. Wilson", "2:00 PM - 3:00 PM")
        )

        val adapter = TimeTableAdapter(timeTable)
        recyclerView.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}