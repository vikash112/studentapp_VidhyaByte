package com.example.educonnect

import android.os.Bundle
import android.widget.ImageView
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class HomeworkDetailsActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_homework_details)

        val homeworkImage = findViewById<ImageView>(R.id.homework_image)
        val homeworkTitle = findViewById<TextView>(R.id.homework_title)
        val homeworkDescription = findViewById<TextView>(R.id.homework_description)

        val imageResId = intent.getIntExtra("image_res_id", 0)
        val title = intent.getStringExtra("title")
        val description = intent.getStringExtra("description")

        if (imageResId != 0) {
            homeworkImage.setImageResource(imageResId)
        }
        homeworkTitle.text = title
        homeworkDescription.text = description
    }
}