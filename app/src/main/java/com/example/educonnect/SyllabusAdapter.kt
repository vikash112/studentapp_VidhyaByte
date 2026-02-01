package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class SyllabusAdapter(private val syllabus: List<Syllabus>) :
    RecyclerView.Adapter<SyllabusAdapter.SyllabusViewHolder>() {

    class SyllabusViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val subjectTextView: TextView = itemView.findViewById(R.id.subject_text_view)
        val descriptionTextView: TextView = itemView.findViewById(R.id.description_text_view)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SyllabusViewHolder {
        val itemView = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_syllabus, parent, false)
        return SyllabusViewHolder(itemView)
    }

    override fun onBindViewHolder(holder: SyllabusViewHolder, position: Int) {
        val currentItem = syllabus[position]
        holder.subjectTextView.text = currentItem.subject
        holder.descriptionTextView.text = currentItem.description
    }

    override fun getItemCount() = syllabus.size
}