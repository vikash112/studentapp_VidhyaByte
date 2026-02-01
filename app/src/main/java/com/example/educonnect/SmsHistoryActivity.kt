package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.educonnect.databinding.ActivitySmsHistoryBinding

class SmsHistoryActivity : AppCompatActivity() {

    private lateinit var binding: ActivitySmsHistoryBinding
    private lateinit var smsAdapter: SmsAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivitySmsHistoryBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupRecyclerView()

        binding.backButton.setOnClickListener {
            finish()
        }
    }

    private fun setupRecyclerView() {
        smsAdapter = SmsAdapter()
        binding.smsRecyclerView.apply {
            layoutManager = LinearLayoutManager(this@SmsHistoryActivity)
            adapter = smsAdapter
        }

        // Dummy data - replace with actual data
        val smsList = listOf(
            Sms("Your fee payment is due.", "2024-07-28", "Delivered"),
            Sms("New course materials have been uploaded.", "2024-07-27", "Delivered"),
            Sms("Your leave request has been approved.", "2024-07-26", "Delivered")
        )
        smsAdapter.submitList(smsList)
    }
}

data class Sms(val message: String, val date: String, val status: String)