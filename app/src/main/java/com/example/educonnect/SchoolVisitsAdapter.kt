package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class SchoolVisitsAdapter(private val schoolVisits: List<SchoolVisit>) : RecyclerView.Adapter<SchoolVisitsAdapter.SchoolVisitViewHolder>() {

    class SchoolVisitViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val dateTextView: TextView = itemView.findViewById(R.id.visit_date_text_view)
        val reasonTextView: TextView = itemView.findViewById(R.id.visit_reason_text_view)
        val statusTextView: TextView = itemView.findViewById(R.id.visit_status_text_view)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SchoolVisitViewHolder {
        val itemView = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_school_visit, parent, false)
        return SchoolVisitViewHolder(itemView)
    }

    override fun onBindViewHolder(holder: SchoolVisitViewHolder, position: Int) {
        val currentItem = schoolVisits[position]
        holder.dateTextView.text = currentItem.date
        holder.reasonTextView.text = currentItem.reason
        holder.statusTextView.text = "Status: ${currentItem.status}"
    }

    override fun getItemCount() = schoolVisits.size
}