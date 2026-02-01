package com.example.educonnect

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.example.educonnect.databinding.ActivityQuizPlayerPageBinding

class QuizPlayerPageActivity : AppCompatActivity() {

    private lateinit var binding: ActivityQuizPlayerPageBinding
    private var currentQuestionIndex = 0

    private val questions = listOf(
        Question("What is the capital of France?", listOf("Berlin", "Madrid", "Paris", "Rome"), 2),
        Question("What is 2 + 2?", listOf("3", "4", "5", "6"), 1)
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityQuizPlayerPageBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.backButton.setOnClickListener {
            finish()
        }

        displayQuestion()

        binding.nextButton.setOnClickListener {
            currentQuestionIndex++
            if (currentQuestionIndex < questions.size) {
                displayQuestion()
            } else {
                // End of quiz
            }
        }
    }

    private fun displayQuestion() {
        val question = questions[currentQuestionIndex]
        binding.questionTextView.text = question.text
        binding.option1RadioButton.text = question.options[0]
        binding.option2RadioButton.text = question.options[1]
        binding.option3RadioButton.text = question.options[2]
        binding.option4RadioButton.text = question.options[3]
        binding.optionsRadioGroup.clearCheck()
    }
}

data class Question(val text: String, val options: List<String>, val correctOption: Int)
