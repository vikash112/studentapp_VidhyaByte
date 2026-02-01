package com.example.educonnect

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

data class Certificate(val name: String, val icon: Int)

class CertificateAdapter(private val certificates: List<Certificate>) :
    RecyclerView.Adapter<CertificateAdapter.ViewHolder>() {

    class ViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val icon: ImageView = itemView.findViewById(R.id.certificate_icon)
        val name: TextView = itemView.findViewById(R.id.certificate_name)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_certificate, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val certificate = certificates[position]
        holder.icon.setImageResource(certificate.icon)
        holder.name.text = certificate.name
    }

    override fun getItemCount() = certificates.size
}