package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.educonnect.databinding.ActivityDateSheetBinding

class DateSheetActivity : AppCompatActivity() {

    private lateinit var binding: ActivityDateSheetBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityDateSheetBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        val dateSheets = listOf("Mid-Term Examination", "Final Examination")
        val adapter = DateSheetAdapter(dateSheets)
        binding.dateSheetRecyclerView.layoutManager = LinearLayoutManager(this)
        binding.dateSheetRecyclerView.adapter = adapter
    }
}