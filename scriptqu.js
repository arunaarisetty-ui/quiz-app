const questions = [
      {
        question: "which css property is used to change the text color of an element?",
        options: ["background-color", "font-color", "color", "text-color"],
        answer: "color"
      },
      {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        answer: "Cascading Style Sheets"
      },
      {
        question: "which keyword is used to declare a varible in javascript?",
        options: ["var", "let", "const", "all of the above"],
        answer: "all of the above"
      },
      {
        question: "which tag is used to create a hyperlink?",
        options:["<link>","<a>","<href>","<button>"],
        answer: "<a>"
      },
      {
        question: "what is the correct syntax for an html?",
        options:["//this is a comment","<!--this is a comment-->","/*this is a comment*/","#this is a comment"],
        answer: "<!--this is a comment-->"
      },
      {
        question: "which html attribute is used to specify the source of an image?",
        options:["alt","href","scr","link"],
        answer: "scr"
      },
      {
        question: "in css how would you center a block-level element horizontally within its parent container?",
        options:["margin:auto;","text-align:center;","position:center;","align:middle;"],
        answer: "margin:auto;"
      },
      {
        question: "which html tag is used for the largest heading?",
        options:["<heading>","<h1>","<h6>","<head>"],
        answer: "<h1>"
      },
      {
        question: "what is the default value of the position property in css?",
        options:["relative","absolute","fixed","static"],
        answer: "static"
      },
      
      
      
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;

    // Elements
    const landingPage = document.getElementById("landing");
    const quizPage = document.getElementById("quiz");
    const resultPage = document.getElementById("result");
    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");
    const scoreEl = document.getElementById("score");
    const lastScoreEl = document.getElementById("lastScore");

    // Show last attempt score if available
    if(localStorage.getItem("lastScore")) {
      lastScoreEl.textContent = "Last Score: " + localStorage.getItem("lastScore");
    }

    function startQuiz() {
      landingPage.classList.add("hide");
      quizPage.classList.remove("hide");
      loadQuestion();
    }

    function loadQuestion() {
      let current = questions[currentQuestionIndex];
      questionEl.textContent = current.question;
      optionsEl.innerHTML = "";
      current.options.forEach(option => {
        let btn = document.createElement("button");
        btn.classList.add("list-group-item", "list-group-item-action");
        btn.textContent = option;
        btn.onclick = () => selectOption(btn, option);
        optionsEl.appendChild(btn);
      });
    }

    function selectOption(button, option) {
      selectedOption = option;
      let allBtns = optionsEl.querySelectorAll("button");
      allBtns.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
    }

    function nextQuestion() {
      if(!selectedOption) return alert("Please select an answer!");
      if(selectedOption === questions[currentQuestionIndex].answer) {
        score++;
      }
      selectedOption = null;
      currentQuestionIndex++;
      if(currentQuestionIndex < questions.length) {
        loadQuestion();
      } else {
        endQuiz();
      }
    }

    function endQuiz() {
      quizPage.classList.add("hide");
      resultPage.classList.remove("hide");
      scoreEl.textContent = `${score} / ${questions.length}`;
      localStorage.setItem("lastScore", `${score} / ${questions.length}`);
    }

    function restartQuiz() {
      currentQuestionIndex = 0;
      score = 0;
      resultPage.classList.add("hide");
      landingPage.classList.remove("hide");
    }
  

