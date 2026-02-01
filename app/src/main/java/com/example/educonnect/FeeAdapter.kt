package com.example.educonnect

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.example.educonnect.databinding.ItemFeeBinding

class FeeAdapter(private val fees: List<Fee>) : RecyclerView.Adapter<FeeAdapter.FeeViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): FeeViewHolder {
        val binding = ItemFeeBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return FeeViewHolder(binding)
    }

    override fun onBindViewHolder(holder: FeeViewHolder, position: Int) {
        val fee = fees[position]
        holder.binding.feeTitle.text = fee.title
        holder.binding.feeAmount.text = "Amount: ${fee.amount}"
        holder.binding.feeDueDate.text = "Due Date: ${fee.dueDate}"
    }

    override fun getItemCount() = fees.size

    class FeeViewHolder(val binding: ItemFeeBinding) : RecyclerView.ViewHolder(binding.root)
}

data class Fee(val title: String, val amount: String, val dueDate: String)
