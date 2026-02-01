package com.example.educonnect

import android.os.Bundle
import android.widget.ImageView
import androidx.appcompat.app.AppCompatActivity

class GalleryDetailsActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_gallery_details)

        val imageView = findViewById<ImageView>(R.id.image_view)
        val imageResId = intent.getIntExtra("image_res_id", 0)

        if (imageResId != 0) {
            imageView.setImageResource(imageResId)
        }
    }
}