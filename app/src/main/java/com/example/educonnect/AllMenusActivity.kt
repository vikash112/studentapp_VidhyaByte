package com.example.educonnect

import android.os.Bundle
import android.view.LayoutInflater
import android.widget.GridLayout
import android.widget.ImageView
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

data class MenuItem(val name: String, val icon: Int)

class AllMenusActivity : AppCompatActivity() {

    private val menuData = listOf(
        "RECENTLY USED" to listOf(
            MenuItem("Mail Box", R.drawable.ic_mail),
            MenuItem("Attendance", R.drawable.ic_calendar_check),
            MenuItem("School Visit", R.drawable.ic_shield),
            MenuItem("Achievements", R.drawable.ic_award)
        ),
        "ACADEMICS" to listOf(
            MenuItem("Achievements", R.drawable.ic_award),
            MenuItem("Attendance", R.drawable.ic_calendar_check),
            MenuItem("Homework", R.drawable.ic_book_open),
            MenuItem("Remarks", R.drawable.ic_message_square),
            MenuItem("Results", R.drawable.ic_clipboard_list),
            MenuItem("Syllabus", R.drawable.ic_book),
            MenuItem("Time Table", R.drawable.ic_calendar_clock)
        )
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_all_menus)

        val gridLayout = findViewById<GridLayout>(R.id.menus_grid)

        for ((section, items) in menuData) {
            val sectionHeader = TextView(this)
            sectionHeader.text = section
            gridLayout.addView(sectionHeader)

            for (item in items) {
                val menuItemView = LayoutInflater.from(this).inflate(R.layout.item_menu, gridLayout, false)
                val icon = menuItemView.findViewById<ImageView>(R.id.menu_icon)
                val name = menuItemView.findViewById<TextView>(R.id.menu_name)

                icon.setImageResource(item.icon)
                name.text = item.name

                gridLayout.addView(menuItemView)
            }
        }
    }
}