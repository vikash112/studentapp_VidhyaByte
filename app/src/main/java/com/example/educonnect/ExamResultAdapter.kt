package com.example.educonnect

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.example.educonnect.databinding.ItemExamResultBinding

class ExamResultAdapter(private val examResults: List<ExamResult>) : RecyclerView.Adapter<ExamResultAdapter.ExamResultViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ExamResultViewHolder {
        val binding = ItemExamResultBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return ExamResultViewHolder(binding)
    }

    override fun onBindViewHolder(holder: ExamResultViewHolder, position: Int) {
        val examResult = examResults[position]
        holder.binding.examTitle.text = examResult.title
        holder.binding.examMarks.text = "Marks: ${examResult.marks}"
        holder.binding.examGrade.text = "Grade: ${examResult.grade}"
    }

    override fun getItemCount() = examResults.size

    class ExamResultViewHolder(val binding: ItemExamResultBinding) : RecyclerView.ViewHolder(binding.root)
}

data class ExamResult(val title: String, val marks: String, val grade: String)
