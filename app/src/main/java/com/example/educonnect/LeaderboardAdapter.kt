package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class LeaderboardAdapter(private val leaderboard: List<LeaderboardItem>) : RecyclerView.Adapter<LeaderboardAdapter.ViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_leaderboard, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val item = leaderboard[position]
        holder.rankTextView.text = item.rank.toString()
        holder.nameTextView.text = item.name
        holder.scoreTextView.text = item.score.toString()
    }

    override fun getItemCount() = leaderboard.size

    class ViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val rankTextView: TextView = itemView.findViewById(R.id.rank_text_view)
        val nameTextView: TextView = itemView.findViewById(R.id.name_text_view)
        val scoreTextView: TextView = itemView.findViewById(R.id.score_text_view)
    }
}