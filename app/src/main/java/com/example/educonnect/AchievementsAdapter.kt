package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class AchievementsAdapter(private val achievements: List<Achievement>) :
    RecyclerView.Adapter<AchievementsAdapter.ViewHolder>() {

    class ViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val titleTextView: TextView = view.findViewById(R.id.titleTextView)
        val subtitleTextView: TextView = view.findViewById(R.id.subtitleTextView)
        val dateTextView: TextView = view.findViewById(R.id.dateTextView)
        val positionTextView: TextView = view.findViewById(R.id.positionTextView)
        val levelTextView: TextView = view.findViewById(R.id.levelTextView)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_achievement, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val achievement = achievements[position]
        holder.titleTextView.text = achievement.title
        holder.subtitleTextView.text = achievement.subtitle
        holder.dateTextView.text = achievement.date
        holder.positionTextView.text = achievement.position
        holder.levelTextView.text = achievement.level
    }

    override fun getItemCount() = achievements.size
}