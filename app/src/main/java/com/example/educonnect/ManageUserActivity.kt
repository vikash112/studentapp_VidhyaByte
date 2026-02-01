package com.example.educonnect

import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity

class ManageUserActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_manage_user)

        val userNameTextView = findViewById<TextView>(R.id.user_name_text_view)
        val editProfileButton = findViewById<Button>(R.id.edit_profile_button)

        // You can fetch the user's name from your backend here
        userNameTextView.text = "John Doe"

        editProfileButton.setOnClickListener {
            // Handle the edit profile button click
            Toast.makeText(this, "Edit Profile Clicked", Toast.LENGTH_SHORT).show()
        }
    }
}