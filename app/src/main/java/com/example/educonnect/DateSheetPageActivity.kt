package com.example.educonnect

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.example.educonnect.databinding.ActivityDateSheetPageBinding

class DateSheetPageActivity : AppCompatActivity() {

    private lateinit var binding: ActivityDateSheetPageBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityDateSheetPageBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        binding.shareButton.setOnClickListener {
            val examTitle = binding.examTitleTextView.text.toString()
            // You can customize the share message with actual data
            val shareMessage = "Check out the date sheet for the $examTitle!\n\n" +
                    "2023-11-15 - Mathematics - 9:00 AM\n" +
                    "2023-11-17 - Science - 10:00 AM\n" +
                    "2023-11-20 - English - 9:30 AM"

            val shareIntent = Intent(Intent.ACTION_SEND)
            shareIntent.type = "text/plain"
            shareIntent.putExtra(Intent.EXTRA_TEXT, shareMessage)
            startActivity(Intent.createChooser(shareIntent, "Share Date Sheet"))
        }
    }
}