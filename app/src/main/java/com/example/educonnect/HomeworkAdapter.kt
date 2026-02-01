package com.example.educonnect

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.example.educonnect.databinding.ItemHomeworkBinding

data class Homework(val subject: String, val description: String, val dueDate: String)

class HomeworkAdapter(private val homeworkList: List<Homework>) :
    RecyclerView.Adapter<HomeworkAdapter.HomeworkViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int):
            HomeworkViewHolder {
        val binding = ItemHomeworkBinding.inflate(
            LayoutInflater.from(parent.context),
            parent,
            false
        )
        return HomeworkViewHolder(binding)
    }

    override fun onBindViewHolder(holder: HomeworkViewHolder, position: Int) {
        val homework = homeworkList[position]
        holder.binding.subjectTextView.text = homework.subject
        holder.binding.descriptionTextView.text = homework.description
        holder.binding.dueDateTextView.text = homework.dueDate
    }

    override fun getItemCount(): Int = homeworkList.size

    class HomeworkViewHolder(val binding: ItemHomeworkBinding) :
        RecyclerView.ViewHolder(binding.root)
}