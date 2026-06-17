const questions = [
  {
    topic: "General Science",
    question: "What is the chemical symbol for water?",
    possibleAnswers: ["H2O", "CO2", "O2", "Og"],
    correctAnswer: "H2O",
  },
  {
    topic: "History",
    question: "Who was the first President of the United States?",
    possibleAnswers: ["Jefferson", "Washington", "Lincoln", "Adams"],
    correctAnswer: "Washington",
  },
  {
    topic: "Tech",
    question: "What does HTML stand for?",
    possibleAnswers: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Master", "Home Tool Markup"],
    correctAnswer: "Hyper Text Markup Language",
  },
  {
    topic: "Geography",
    question: "Which is the largest ocean on Earth?",
    possibleAnswers: ["Atlantic", "Indian", "Pacific", "Arctic"],
    correctAnswer: "Pacific",
  },
  {
    topic: "Sports",
    question: "How many players are on a standard soccer team?",
    possibleAnswers: ["9", "10", "11", "12"],
    correctAnswer: "11",
  },
  {
    topic: "Science",
    question: "What planet is known as the Red Planet?",
    possibleAnswers: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
  },
];

// Select DOM elements
const quizProgress = document.getElementById("quizProgress"); 
const questionContainer = document.getElementById("questioncontainer"); 
const answerContainer = document.getElementById("answercontainer"); 

let currentQuestionIndex = 0;

/**
 * Renders the current question, answers, and progress bar.
 * - Clears previous content.
 * - Creates progress dots (spans) based on total questions.
 * - Highlights the current dot.
 * - Displays the question text and topic.
 * - Generates answer buttons in a grid.
 * - Adds click listeners to check answers.
 */
function handleQuestion(index) {
  
  // 1. Reset and Build Progress Bar
  quizProgress.innerHTML = "";
  // Create a span for every question
  questions.forEach(() => {
    const dot = document.createElement("span");
    quizProgress.appendChild(dot);
  });

  // Highlight the current dot
  let spans = document.querySelectorAll("#quizProgress span");
  // Reset all first, then color up to current
  spans.forEach(s => s.classList.remove("seen"));
  if (spans[index]) {
      spans[index].classList.add("seen");
  }

  // 2. Display Question
  // Using template literals (`) instead of single quotes (') for variables
  questionContainer.innerHTML = `
      <p class="topic-tag">${questions[index].topic}</p>
      <h2 class="question-text">${questions[index].question}</h2>
  `;

  // 3. Generate Answers
  answerContainer.innerHTML = "";
  
  // Add letter labels (A, B, C, D) to answers for the UI style
  const labels = ['A', 'B', 'C', 'D'];

  questions[index].possibleAnswers.forEach((answer, i) => {
      const btn = document.createElement("button");
      btn.classList.add("answer-btn");
      
      // Create inner HTML for the button to show the Letter and the Answer text
      btn.innerHTML = `
          <span class="btn-label">${labels[i]}</span>
          <span class="btn-text">${answer}</span>
      `;
      
      // Add click event immediately
      btn.addEventListener("click", (e) => {
          // Prevent double clicking
          const allBtns = document.querySelectorAll(".answer-btn");
          allBtns.forEach(b => b.disabled = true);

          if (answer === questions[index].correctAnswer) {
              btn.classList.add("correct");
              console.log("Correct!");
          } else {
              btn.classList.add("wrong");
              console.log("Wrong!");
              // Highlight the correct one automatically
              allBtns.forEach(b => {
                  if (b.querySelector(".btn-text").textContent === questions[index].correctAnswer) {
                      b.classList.add("correct");
                  }
              });
          }

          // Show Next button logic
          const nextBtn = document.getElementById("next-btn");
          if (nextBtn) nextBtn.style.display = "block";
      });

      answerContainer.appendChild(btn);
  });

  // Create Next Button if it doesn't exist
  if (!document.getElementById("next-btn")) {
      const nextBtn = document.createElement("button");
      nextBtn.id = "next-btn";
      nextBtn.textContent = "Next →";
      nextBtn.style.display = "none"; // Hidden until answered
      nextBtn.addEventListener("click", () => {
          if (currentQuestionIndex < questions.length - 1) {
              currentQuestionIndex++;
              handleQuestion(currentQuestionIndex);
          } else {
              // End of quiz logic
              questionContainer.innerHTML = "<h2>Quiz Completed! 🎉</h2>";
              answerContainer.innerHTML = "";
              document.getElementById("next-btn").style.display = "none";
              quizProgress.innerHTML = ""; // Clear progress
          }
      });
      answerContainer.appendChild(nextBtn);
  }
}

// Initialize the quiz
handleQuestion(currentQuestionIndex);