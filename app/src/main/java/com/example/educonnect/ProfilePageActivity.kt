package com.example.educonnect

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat

data class ProfileSection(
    val id: String,
    val title: String,
    val subtitle: String,
    val iconRes: Int,
    val iconColor: Int,
    val bgColor: Int,
    val contentLayoutRes: Int,
    var isExpanded: Boolean = false
)

class ProfilePageActivity : AppCompatActivity() {

    private lateinit var accordionContainer: LinearLayout

    private val sections = listOf(
        ProfileSection("Student Profile", "Student Profile", "Your personal profile details", R.drawable.ic_user, R.color.cyan_500, R.color.cyan_50, R.layout.content_student_profile, true),
        ProfileSection("Parent Details", "Parent Details", "Your family details", R.drawable.ic_users, R.color.rose_800, R.color.rose_50, R.layout.content_parent_details),
        ProfileSection("Address Information", "Address Information", "Your address details", R.drawable.ic_map_pin, R.color.green_600, R.color.green_50, R.layout.content_address_information),
        ProfileSection("Student Certificates", "Student Certificates", "Your certificates", R.drawable.ic_award, R.color.purple_600, R.color.purple_50, R.layout.content_empty_section),
        ProfileSection("Student Documents", "Student Documents", "Your documents", R.drawable.ic_file_text, R.color.orange_500, R.color.orange_50, R.layout.content_empty_section)
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_profile_page)

        accordionContainer = findViewById(R.id.accordion_container)

        setupAccordion()
    }

    private fun setupAccordion() {
        val inflater = LayoutInflater.from(this)

        for (section in sections) {
            val sectionView = inflater.inflate(R.layout.item_profile_section, accordionContainer, false)

            val sectionIcon = sectionView.findViewById<ImageView>(R.id.section_icon)
            val sectionTitle = sectionView.findViewById<TextView>(R.id.section_title)
            val sectionSubtitle = sectionView.findViewById<TextView>(R.id.section_subtitle)
            val sectionToggleIcon = sectionView.findViewById<ImageView>(R.id.section_toggle_icon)
            val sectionContent = sectionView.findViewById<LinearLayout>(R.id.section_content)

            sectionIcon.setImageResource(section.iconRes)
            sectionIcon.setColorFilter(ContextCompat.getColor(this, section.iconColor))
            sectionIcon.setBackgroundColor(ContextCompat.getColor(this, section.bgColor))
            sectionTitle.text = section.title
            sectionSubtitle.text = section.subtitle

            if (section.contentLayoutRes == R.layout.content_empty_section) {
                val emptyView = inflater.inflate(section.contentLayoutRes, sectionContent, true)
                val emptyIcon = emptyView.findViewById<ImageView>(R.id.empty_section_icon)
                val emptyText = emptyView.findViewById<TextView>(R.id.empty_section_text)
                emptyIcon.setImageResource(section.iconRes)
                emptyIcon.setColorFilter(ContextCompat.getColor(this, section.iconColor))
                emptyText.text = if (section.id == "Student Certificates") "No certificates available yet." else "Data not found"
            } else {
                inflater.inflate(section.contentLayoutRes, sectionContent, true)
            }

            updateSectionVisibility(section, sectionContent, sectionToggleIcon)

            sectionView.setOnClickListener {
                section.isExpanded = !section.isExpanded
                updateSectionVisibility(section, sectionContent, sectionToggleIcon)
            }

            accordionContainer.addView(sectionView)
        }
    }

    private fun updateSectionVisibility(section: ProfileSection, content: View, toggleIcon: ImageView) {
        content.visibility = if (section.isExpanded) View.VISIBLE else View.GONE
        toggleIcon.rotation = if (section.isExpanded) 180f else 0f
    }
}