package com.example.educonnect

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.educonnect.databinding.ActivityLeaveApplyPageBinding

class LeaveApplyPageActivity : AppCompatActivity() {

    private lateinit var binding: ActivityLeaveApplyPageBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityLeaveApplyPageBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        binding.submitButton.setOnClickListener {
            val reason = binding.reasonEditText.text.toString()
            val startDate = binding.startDateEditText.text.toString()
            val endDate = binding.endDateEditText.text.toString()

            if (reason.isNotEmpty() && startDate.isNotEmpty() && endDate.isNotEmpty()) {
                // Here you would typically send the leave application to a server
                Toast.makeText(this, "Leave application submitted", Toast.LENGTH_SHORT).show()
                finish()
            } else {
                Toast.makeText(this, "Please fill all the fields", Toast.LENGTH_SHORT).show()
            }
        }
    }
}