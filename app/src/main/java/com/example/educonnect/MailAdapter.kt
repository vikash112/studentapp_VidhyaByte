package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class MailAdapter(private val mails: List<Mail>) : RecyclerView.Adapter<MailAdapter.ViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_mail, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val mail = mails[position]
        holder.subjectTextView.text = mail.subject
        holder.senderTextView.text = mail.sender
        holder.dateTextView.text = mail.date
    }

    override fun getItemCount() = mails.size

    class ViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val subjectTextView: TextView = itemView.findViewById(R.id.subject_text_view)
        val senderTextView: TextView = itemView.findViewById(R.id.sender_text_view)
        val dateTextView: TextView = itemView.findViewById(R.id.date_text_view)
    }
}