package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.educonnect.databinding.ActivityHomeworkPageBinding

class HomeworkPageActivity : AppCompatActivity() {

    private lateinit var binding: ActivityHomeworkPageBinding
    private lateinit var homeworkAdapter: HomeworkAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityHomeworkPageBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val homeworkList = listOf(
            Homework("Math", "Complete exercises 1-10 on page 50.", "Due Date: 2024-08-15"),
            Homework("Science", "Write a report on the solar system.", "Due Date: 2024-08-17"),
            Homework("History", "Read chapter 5 and answer the questions.", "Due Date: 2024-08-20")
        )

        homeworkAdapter = HomeworkAdapter(homeworkList)
        binding.homeworkRecyclerView.adapter = homeworkAdapter
        binding.homeworkRecyclerView.layoutManager = LinearLayoutManager(this)

        binding.backButton.setOnClickListener {
            finish()
        }
    }
}