package com.example.educonnect

import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import androidx.appcompat.app.AppCompatActivity

class ComposeMailActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_compose_mail)

        val toEditText = findViewById<EditText>(R.id.to_edit_text)
        val subjectEditText = findViewById<EditText>(R.id.subject_edit_text)
        val bodyEditText = findViewById<EditText>(R.id.body_edit_text)
        val sendButton = findViewById<Button>(R.id.send_button)

        sendButton.setOnClickListener {
            // Add email sending logic here
        }
    }
}