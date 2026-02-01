package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class MenuAdapter(
    private val menuSections: List<MenuSection>,
    private val onItemClick: (MenuItem) -> Unit
) : RecyclerView.Adapter<MenuAdapter.MenuViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): MenuViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_menu, parent, false)
        return MenuViewHolder(view)
    }

    override fun onBindViewHolder(holder: MenuViewHolder, position: Int) {
        val menuItem = getItemForPosition(position)
        holder.bind(menuItem, onItemClick)
    }

    override fun getItemCount(): Int {
        return menuSections.sumOf { it.items.size }
    }

    private fun getItemForPosition(position: Int): MenuItem {
        var currentPosition = 0
        for (section in menuSections) {
            if (position < currentPosition + section.items.size) {
                return section.items[position - currentPosition]
            }
            currentPosition += section.items.size
        }
        throw IndexOutOfBoundsException("Invalid position")
    }

    class MenuViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        private val menuIcon: ImageView = itemView.findViewById(R.id.menuIcon)
        private val menuName: TextView = itemView.findViewById(R.id.menuName)

        fun bind(menuItem: MenuItem, onItemClick: (MenuItem) -> Unit) {
            menuIcon.setImageResource(menuItem.icon)
            menuName.text = menuItem.name
            itemView.setOnClickListener { onItemClick(menuItem) }
        }
    }
}
