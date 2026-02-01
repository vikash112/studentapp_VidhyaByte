package com.example.educonnect

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.example.educonnect.databinding.ItemDateSheetBinding

class DateSheetAdapter(private val dateSheets: List<String>) : RecyclerView.Adapter<DateSheetAdapter.DateSheetViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): DateSheetViewHolder {
        val binding = ItemDateSheetBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return DateSheetViewHolder(binding)
    }

    override fun onBindViewHolder(holder: DateSheetViewHolder, position: Int) {
        val dateSheet = dateSheets[position]
        holder.binding.dateSheetTitle.text = dateSheet
        holder.binding.downloadButton.setOnClickListener {
            // Handle download button click
        }
    }

    override fun getItemCount() = dateSheets.size

    class DateSheetViewHolder(val binding: ItemDateSheetBinding) : RecyclerView.ViewHolder(binding.root)
}