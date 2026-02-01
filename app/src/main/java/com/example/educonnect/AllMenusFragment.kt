package com.example.educonnect

import android.content.Intent
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.GridLayoutManager
import androidx.recyclerview.widget.RecyclerView

class AllMenusFragment : Fragment() {

    private lateinit var menuRecyclerView: RecyclerView

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        val view = inflater.inflate(R.layout.fragment_all_menus, container, false)
        menuRecyclerView = view.findViewById(R.id.menuRecyclerView)
        menuRecyclerView.layoutManager = GridLayoutManager(activity, 4)

        val menuData = getMenuData()
        menuRecyclerView.adapter = MenuAdapter(menuData) { menuItem ->
            // Handle menu item click
            val intent = when (menuItem.name) {
                "Mail Box" -> Intent(activity, MailBoxActivity::class.java)
                "Attendance" -> Intent(activity, AttendancePageActivity::class.java)
                "School Visit" -> Intent(activity, SchoolVisitActivity::class.java)
                "Achievements" -> Intent(activity, AchievementsPageActivity::class.java)
                "Homework" -> Intent(activity, HomeworkPageActivity::class.java)
                "Remarks" -> Intent(activity, RemarksPageActivity::class.java)
                "Results" -> Intent(activity, ResultsPageActivity::class.java)
                "Syllabus" -> Intent(activity, SyllabusPageActivity::class.java)
                "Time Table" -> Intent(activity, TimeTablePageActivity::class.java)
                "Apply Leaves" -> Intent(activity, LeaveApplyPageActivity::class.java)
                "Calendar" -> Intent(activity, CalendarActivity::class.java)
                "Circulars" -> Intent(activity, CircularsActivity::class.java)
                "Image Gallery" -> Intent(activity, ImageGalleryActivity::class.java)
                "School News" -> Intent(activity, SchoolNewsActivity::class.java)
                "SMS History" -> Intent(activity, SmsHistoryActivity::class.java)
                "E-Connect" -> Intent(activity, EConnectActivity::class.java)
                "E-Learning" -> Intent(activity, ELearningActivity::class.java)
                "Quiz" -> Intent(activity, QuizPlayerPageActivity::class.java)
                "Attender" -> Intent(activity, AttenderActivity::class.java)
                "Consent Form" -> Intent(activity, ConsentFormActivity::class.java)
                "Feedback" -> Intent(activity, FeedbackActivity::class.java)
                "Fees" -> Intent(activity, FeesPageActivity::class.java)
                "Infirmary" -> Intent(activity, InfirmaryActivity::class.java)
                "Library" -> Intent(activity, LibraryActivity::class.java)
                "Transport" -> Intent(activity, TransportPageActivity::class.java)
                else -> null
            }
            intent?.let { startActivity(it) }
        }

        return view
    }

    private fun getMenuData(): List<MenuSection> {
        // This data should ideally come from a data source like a local database or a network call
        return listOf(
            MenuSection(
                "RECENTLY USED", listOf(
                    MenuItem("Mail Box", R.drawable.ic_mail),
                    MenuItem("Attendance", R.drawable.ic_calendar_check),
                    MenuItem("School Visit", R.drawable.ic_shield),
                    MenuItem("Achievements", R.drawable.ic_award)
                )
            ),
            MenuSection(
                "ACADEMICS", listOf(
                    MenuItem("Achievements", R.drawable.ic_award),
                    MenuItem("Attendance", R.drawable.ic_calendar_check),
                    MenuItem("Homework", R.drawable.ic_book_open),
                    MenuItem("Remarks", R.drawable.ic_message_square),
                    MenuItem("Results", R.drawable.ic_clipboard_list),
                    MenuItem("Syllabus", R.drawable.ic_book),
                    MenuItem("Time Table", R.drawable.ic_calendar_clock)
                )
            ),
            // ... add other sections here
        )
    }
}

data class MenuItem(val name: String, val icon: Int)
data class MenuSection(val title: String, val items: List<MenuItem>)
