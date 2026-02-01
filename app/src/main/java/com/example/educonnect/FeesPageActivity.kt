package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.educonnect.databinding.ActivityFeesPageBinding

class FeesPageActivity : AppCompatActivity() {

    private lateinit var binding: ActivityFeesPageBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityFeesPageBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        val fees = listOf(
            Fee("Tuition Fee", "$1000", "2024-12-31"),
            Fee("Library Fee", "$50", "2024-12-31")
        )
        val adapter = FeeAdapter(fees)
        binding.feesRecyclerView.layoutManager = LinearLayoutManager(this)
        binding.feesRecyclerView.adapter = adapter
    }
}