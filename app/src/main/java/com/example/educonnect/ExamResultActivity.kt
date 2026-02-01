package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.educonnect.databinding.ActivityExamResultBinding

class ExamResultActivity : AppCompatActivity() {

    private lateinit var binding: ActivityExamResultBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityExamResultBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        val examResults = listOf(
            ExamResult("Mid-Term Examination", "95/100", "A+"),
            ExamResult("Final Examination", "92/100", "A")
        )
        val adapter = ExamResultAdapter(examResults)
        binding.examResultRecyclerView.layoutManager = LinearLayoutManager(this)
        binding.examResultRecyclerView.adapter = adapter
    }
}