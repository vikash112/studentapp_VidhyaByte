package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class TimeTableAdapter(private val timeTable: List<TimeTable>) :
    RecyclerView.Adapter<TimeTableAdapter.TimeTableViewHolder>() {

    class TimeTableViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val subjectTextView: TextView = itemView.findViewById(R.id.subject_text_view)
        val teacherTextView: TextView = itemView.findViewById(R.id.teacher_text_view)
        val timeTextView: TextView = itemView.findViewById(R.id.time_text_view)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): TimeTableViewHolder {
        val itemView = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_time_table, parent, false)
        return TimeTableViewHolder(itemView)
    }

    override fun onBindViewHolder(holder: TimeTableViewHolder, position: Int) {
        val currentItem = timeTable[position]
        holder.subjectTextView.text = currentItem.subject
        holder.teacherTextView.text = currentItem.teacher
        holder.timeTextView.text = currentItem.time
    }

    override fun getItemCount() = timeTable.size
}