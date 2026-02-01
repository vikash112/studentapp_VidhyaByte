package com.example.educonnect

import android.content.Intent
import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class LeavesActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_leaves)

        val leaveBalanceTextView = findViewById<TextView>(R.id.leave_balance_text_view)
        val applyLeaveButton = findViewById<Button>(R.id.apply_leave_button)

        // You can fetch the leave balance from your backend here
        leaveBalanceTextView.text = "Leave Balance: 10"

        applyLeaveButton.setOnClickListener {
            // Start the activity to apply for leave
            startActivity(Intent(this, LeaveApplyPageActivity::class.java))
        }
    }
}