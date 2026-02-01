package com.example.educonnect

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.example.educonnect.databinding.ItemSmsBinding

class SmsAdapter : ListAdapter<Sms, SmsAdapter.SmsViewHolder>(SmsDiffCallback()) {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int):
            SmsViewHolder {
        val binding = ItemSmsBinding.inflate(
            LayoutInflater.from(parent.context), parent, false)
        return SmsViewHolder(binding)
    }

    override fun onBindViewHolder(holder: SmsViewHolder, position: Int) {
        holder.bind(getItem(position))
    }

    inner class SmsViewHolder(private val binding: ItemSmsBinding) :
        RecyclerView.ViewHolder(binding.root) {
        fun bind(sms: Sms) {
            binding.smsMessage.text = sms.message
            binding.smsDate.text = sms.date
            binding.smsStatus.text = sms.status
        }
    }
}

class SmsDiffCallback : DiffUtil.ItemCallback<Sms>() {
    override fun areItemsTheSame(oldItem: Sms, newItem: Sms):
            Boolean {
        return oldItem.date == newItem.date
    }

    override fun areContentsTheSame(oldItem: Sms, newItem: Sms):
            Boolean {
        return oldItem == newItem
    }
}