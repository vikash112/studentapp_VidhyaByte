package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.educonnect.databinding.ActivityTeacherListPageBinding

class TeacherListPageActivity : AppCompatActivity() {

    private lateinit var binding: ActivityTeacherListPageBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityTeacherListPageBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        val teachers = listOf(
            Teacher("John Doe", "Mathematics"),
            Teacher("Jane Smith", "Science"),
            Teacher("Peter Jones", "English"),
            Teacher("Mary Williams", "History"),
            Teacher("David Brown", "Geography"),
            Teacher("Susan Davis", "Computer Science")
        )

        binding.teachersRecyclerView.layoutManager = LinearLayoutManager(this)
        binding.teachersRecyclerView.adapter = TeacherAdapter(teachers)
    }
}