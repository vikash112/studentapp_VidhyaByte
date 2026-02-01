package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class LeaderboardActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_leaderboard)

        val leaderboardRecyclerView = findViewById<RecyclerView>(R.id.leaderboard_recycler_view)
        leaderboardRecyclerView.layoutManager = LinearLayoutManager(this)

        val leaderboard = listOf(
            LeaderboardItem(1, "Student 1", 100),
            LeaderboardItem(2, "Student 2", 95),
            LeaderboardItem(3, "Student 3", 90),
            LeaderboardItem(4, "Student 4", 85),
            LeaderboardItem(5, "Student 5", 80)
        )

        val adapter = LeaderboardAdapter(leaderboard)
        leaderboardRecyclerView.adapter = adapter
    }
}