
    const quizQuestions = [
      {
        question: "What keyword declares a variable that can't be reassigned?",
        choices: ["A) var", "B) let", "C) const", "D) static"],
        answer: "C",
      },
      {
        question: "Which method adds an element to the END of an array?",
        choices: ["A) push", "B) shift", "C) unshift", "D) pop"],
        answer: "A",
      },
      {
        question: "What does '===' check that '==' does not?",
        choices: ["A) Nothing, they're identical", "B) Type, in addition to value", "C) Array length", "D) Object references only"],
        answer: "B",
      },
      {
        question: "Which array method returns a NEW transformed array?",
        choices: ["A) forEach", "B) filter", "C) map", "D) find"],
        answer: "C",
      },
      {
        question: "What will typeof [] return?",
        choices: ["A) 'array'", "B) 'object'", "C) 'list'", "D) 'undefined'"],
        answer: "B",
      },
    ];

    //STEP 2
    function checkAnswer(question, submittedAnswer) {
      return question.answer === String(submittedAnswer).toUpperCase().trim();
    }

    //STEP 3
    function getGrade(percentage) {
      if (percentage >= 90) return { letter: "A", comment: "Distinction!" };
      if (percentage >= 80) return { letter: "B", comment: "Good." };
      if (percentage >= 70) return { letter: "C", comment: "Pass." };
      if (percentage >= 60) return { letter: "F", comment: "Fail." };
      return { letter: "F", comment: "Please take the test again." };
    }

    
    let currentIdx = 0;
    let selectedAnswers = [];

    // DOM
    const questionText = document.getElementById("question-text");
    const choicesContainer = document.getElementById("choices-container");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const quizScreen = document.getElementById("quiz-screen");
    const resultsScreen = document.getElementById("results-screen");

    function renderQuestion() {
      const q = quizQuestions[currentIdx];
      
    
      progressText.textContent = `Question ${currentIdx + 1} of ${quizQuestions.length}`;
      progressBar.style.width = `${((currentIdx + 1) / quizQuestions.length) * 100}%`;
      
      questionText.textContent = `${currentIdx + 1}. ${q.question}`;
    
      prevBtn.disabled = currentIdx === 0;

      
      choicesContainer.innerHTML = "";


      const savedAnswer = selectedAnswers[currentIdx];
      nextBtn.disabled = !savedAnswer;
      nextBtn.textContent = currentIdx === quizQuestions.length - 1 ? "Finish" : "Next";

    
      q.choices.forEach((choice) => {
        const letter = choice.charAt(0); 
        const isSelected = savedAnswer === letter;
        
        const btn = document.createElement("button");
        
    
        btn.className = `w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between font-medium choice-btn ${
          isSelected 
            ? "border-indigo-500 bg-indigo-600/10 text-indigo-400" 
            : "border-slate-700 bg-slate-800/50 hover:bg-slate-700/50 hover:border-indigo-500/50 text-slate-300"
        }`;
        
        btn.innerHTML = `<span>${choice}</span>`;
        btn.onclick = () => selectChoice(btn, letter);
        choicesContainer.appendChild(btn);
      });
    }

    function selectChoice(selectedBtn, letter) {
      
      document.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.classList.remove("border-indigo-500", "bg-indigo-600/10", "text-indigo-400");
        btn.classList.add("border-slate-700", "bg-slate-800/50", "text-slate-300");
      });

      // Apply active style to selected button
      selectedBtn.classList.remove("border-slate-700", "bg-slate-800/50", "text-slate-300");
      selectedBtn.classList.add("border-indigo-500", "bg-indigo-600/10", "text-indigo-400");

      
      selectedAnswers[currentIdx] = letter;
      nextBtn.disabled = false;
    }

    
    prevBtn.addEventListener("click", () => {
      if (currentIdx > 0) {
        currentIdx--;
        renderQuestion();
      }
    });

    
    nextBtn.addEventListener("click", () => {
      if (currentIdx < quizQuestions.length - 1) {
        currentIdx++;
        renderQuestion();
      } else {
        showResults();
      }
    });

    
    function showResults() {
      let score = 0;

      for (let i = 0; i < quizQuestions.length; i++) {
        if (checkAnswer(quizQuestions[i], selectedAnswers[i])) {
          score++;
        }
      }

      const percentage = Math.round((score / quizQuestions.length) * 100);
      const grade = getGrade(percentage);

      
      document.getElementById("grade-letter").textContent = grade.letter;
      document.getElementById("grade-comment").textContent = grade.comment;
      document.getElementById("score-text").textContent = `You scored ${score} out of ${quizQuestions.length} (${percentage}%)`;

      // Switch views
      quizScreen.classList.add("hidden");
      resultsScreen.classList.remove("hidden");
    }

    function restartQuiz() {
      currentIdx = 0;
      selectedAnswers = [];
      resultsScreen.classList.add("hidden");
      quizScreen.classList.remove("hidden");
      renderQuestion();
    }

    // Initial render call
    renderQuestion();