package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class MyCoursesActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_my_courses)

        val coursesRecyclerView = findViewById<RecyclerView>(R.id.courses_recycler_view)
        coursesRecyclerView.layoutManager = LinearLayoutManager(this)

        val courses = listOf(
            Course("Introduction to Android Development", "Learn the basics of Android development."),
            Course("Advanced Kotlin", "Take your Kotlin skills to the next level."),
            Course("Firebase for Android", "Learn how to use Firebase in your Android apps.")
        )

        val adapter = CourseAdapter(courses)
        coursesRecyclerView.adapter = adapter
    }
}