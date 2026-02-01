package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class CertificateActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_certificate)

        val recyclerView = findViewById<RecyclerView>(R.id.certificates_recycler_view)
        recyclerView.layoutManager = LinearLayoutManager(this)

        val certificates = listOf(
            Certificate("Sports Certificate", R.drawable.ic_award),
            Certificate("Computer Graphics", R.drawable.ic_award),
            Certificate("Web Development", R.drawable.ic_award)
        )

        val adapter = CertificateAdapter(certificates)
        recyclerView.adapter = adapter
    }
}