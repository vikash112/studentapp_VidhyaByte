package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.bumptech.glide.Glide

class BooksAdapter(private val books: List<Book>) : RecyclerView.Adapter<BooksAdapter.BookViewHolder>() {

    class BookViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val coverImageView: ImageView = itemView.findViewById(R.id.book_cover_image_view)
        val titleTextView: TextView = itemView.findViewById(R.id.book_title_text_view)
        val authorTextView: TextView = itemView.findViewById(R.id.book_author_text_view)
        val dueDateTextView: TextView = itemView.findViewById(R.id.due_date_text_view)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): BookViewHolder {
        val itemView = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_book, parent, false)
        return BookViewHolder(itemView)
    }

    override fun onBindViewHolder(holder: BookViewHolder, position: Int) {
        val currentItem = books[position]
        holder.titleTextView.text = currentItem.title
        holder.authorTextView.text = currentItem.author
        holder.dueDateTextView.text = "Due: ${currentItem.dueDate}"

        Glide.with(holder.itemView.context)
            .load(currentItem.coverUrl)
            .into(holder.coverImageView)
    }

    override fun getItemCount() = books.size
}