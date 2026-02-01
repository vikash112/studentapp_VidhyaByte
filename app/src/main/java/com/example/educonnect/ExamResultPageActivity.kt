package com.example.educonnect

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.example.educonnect.databinding.ActivityExamResultPageBinding

class ExamResultPageActivity : AppCompatActivity() {

    private lateinit var binding: ActivityExamResultPageBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityExamResultPageBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        binding.shareButton.setOnClickListener {
            val examTitle = binding.examTitleTextView.text.toString()
            val date = binding.dateTextView.text.toString()
            // You can customize the share message with actual data
            val shareMessage = "Check out my exam result!\n\n$examTitle\n$date\n\nMathematics: 85/100\nScience: 92/100\nEnglish: 78/100"

            val shareIntent = Intent(Intent.ACTION_SEND)
            shareIntent.type = "text/plain"
            shareIntent.putExtra(Intent.EXTRA_TEXT, shareMessage)
            startActivity(Intent.createChooser(shareIntent, "Share Exam Result"))
        }
    }
}