package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class MailBoxActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_mail_box)

        val mailRecyclerView = findViewById<RecyclerView>(R.id.mail_recycler_view)
        mailRecyclerView.layoutManager = LinearLayoutManager(this)

        val mails = listOf(
            Mail("Regarding your fee payment", "Accounts Department", "2024-07-29"),
            Mail("Mid-term exam schedule", "Examination Department", "2024-07-28"),
            Mail("Holiday announcement", "Principal's Office", "2024-07-27")
        )

        val adapter = MailAdapter(mails)
        mailRecyclerView.adapter = adapter
    }
}