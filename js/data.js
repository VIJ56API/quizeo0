/* ============================================================
   data.js — Quiz Questions Data
   Languages: C, Python, Java, CSS, HTML, JavaScript, PHP
============================================================ */

const QuizData = {

  c: {
    name: 'C',
    emoji: '⚙️',
    color: '#2563EB',
    questions: [
      { question: "Which header file is required for printf() in C?", options: ["stdio.h","stdlib.h","string.h","math.h"], correct: "stdio.h" },
      { question: "What is the size of int in C (on most 32-bit systems)?", options: ["2 bytes","4 bytes","8 bytes","1 byte"], correct: "4 bytes" },
      { question: "Which operator is used to access a structure member via a pointer?", options: [".","->","::","*"], correct: "->" },
      { question: "What does 'malloc' return when memory allocation fails?", options: ["0","NULL","-1","false"], correct: "NULL" },
      { question: "Which keyword is used to define a constant in C?", options: ["const","final","static","define"], correct: "const" },
      { question: "What is the correct syntax for a single-line comment in C?", options: ["// comment","# comment","/* comment */","' comment"], correct: "// comment" },
      { question: "What does the 'sizeof' operator return?", options: ["Number of elements","Memory size in bytes","String length","Pointer address"], correct: "Memory size in bytes" },
      { question: "Which loop is guaranteed to execute at least once?", options: ["for","while","do-while","foreach"], correct: "do-while" },
      { question: "What is the entry point function in a C program?", options: ["start()","run()","main()","init()"], correct: "main()" },
      { question: "Which function is used to free dynamically allocated memory?", options: ["delete()","free()","clear()","dealloc()"], correct: "free()" },
      { question: "What does 'EOF' stand for in C?", options: ["End Of Function","End Of File","Error On Fetch","End Of Format"], correct: "End Of File" },
      { question: "Which data type stores a single character in C?", options: ["string","char","byte","letter"], correct: "char" },
    ]
  },

  python: {
    name: 'Python',
    emoji: '🐍',
    color: '#0EA5E9',
    questions: [
      { question: "Which keyword is used to define a function in Python?", options: ["func","function","def","lambda"], correct: "def" },
      { question: "What data type is the result of: type(3/2) in Python 3?", options: ["int","float","str","complex"], correct: "float" },
      { question: "Which method adds an element to the end of a list?", options: ["add()","push()","append()","insert()"], correct: "append()" },
      { question: "How do you start a comment in Python?", options: ["//","/*","#","--"], correct: "#" },
      { question: "What is the output of print(2**3) in Python?", options: ["6","8","9","5"], correct: "8" },
      { question: "Which keyword is used for inheritance in Python?", options: ["inherits","extends","super","(ClassName)"], correct: "(ClassName)" },
      { question: "What does 'len()' return for an empty list []?", options: ["None","0","1","-1"], correct: "0" },
      { question: "Which built-in function converts a string to an integer?", options: ["str()","float()","int()","num()"], correct: "int()" },
      { question: "What is a lambda function in Python?", options: ["A class method","An anonymous function","A module","A decorator"], correct: "An anonymous function" },
      { question: "Which of these is a valid dictionary in Python?", options: ['[1,2,3]','{"key": "value"}','(1,2,3)','<key:value>'], correct: '{"key": "value"}' },
      { question: "What does PEP 8 define?", options: ["Python runtime","Style guide for code","Package manager","Error handling"], correct: "Style guide for code" },
      { question: "Which keyword is used to handle exceptions in Python?", options: ["catch","except","handle","error"], correct: "except" },
    ]
  },

  java: {
    name: 'Java',
    emoji: '☕',
    color: '#F59E0B',
    questions: [
      { question: "Which keyword is used to create an object in Java?", options: ["create","object","new","make"], correct: "new" },
      { question: "What is the parent class of all classes in Java?", options: ["Base","Super","Object","Root"], correct: "Object" },
      { question: "Which access modifier makes a member accessible only within its class?", options: ["public","protected","private","default"], correct: "private" },
      { question: "What does JVM stand for?", options: ["Java Visual Machine","Java Virtual Machine","Java Verified Module","Java Variable Memory"], correct: "Java Virtual Machine" },
      { question: "Which data type is used for true/false values in Java?", options: ["bit","bool","boolean","flag"], correct: "boolean" },
      { question: "What is the correct way to declare the main method in Java?", options: ["public void main()","static void main(String[] args)","public static void main(String[] args)","void main()"], correct: "public static void main(String[] args)" },
      { question: "Which keyword is used to inherit a class in Java?", options: ["inherits","implements","extends","super"], correct: "extends" },
      { question: "What does 'final' keyword do to a variable?", options: ["Makes it global","Makes it constant","Makes it private","Makes it static"], correct: "Makes it constant" },
      { question: "Which collection allows duplicate elements in Java?", options: ["Set","HashSet","List","Map"], correct: "List" },
      { question: "What is the default value of an int in Java?", options: ["null","undefined","1","0"], correct: "0" },
      { question: "Which exception is thrown when dividing by zero?", options: ["NullPointerException","IndexOutOfBoundsException","ArithmeticException","RuntimeException"], correct: "ArithmeticException" },
      { question: "What is an interface in Java?", options: ["A class with all methods","A blueprint with abstract methods","A data type","A variable"], correct: "A blueprint with abstract methods" },
    ]
  },

  css: {
    name: 'CSS',
    emoji: '🎨',
    color: '#8B5CF6',
    questions: [
      { question: "What does CSS stand for?", options: ["Computer Style Sheets","Creative Style System","Cascading Style Sheets","Colorful Style Syntax"], correct: "Cascading Style Sheets" },
      { question: "Which property changes the text color?", options: ["font-color","text-color","color","foreground"], correct: "color" },
      { question: "Which selector targets elements with class 'box'?", options: ["#box",".box","box","*box"], correct: ".box" },
      { question: "What is the default value of the 'position' property?", options: ["relative","absolute","fixed","static"], correct: "static" },
      { question: "Which property is used to add space inside an element's border?", options: ["margin","spacing","padding","border-spacing"], correct: "padding" },
      { question: "What does 'z-index' control?", options: ["Zoom level","Element opacity","Stacking order","Element size"], correct: "Stacking order" },
      { question: "Which value makes an element a flex container?", options: ["display: block","display: flex","display: grid","display: inline"], correct: "display: flex" },
      { question: "Which property controls how elements wrap in flexbox?", options: ["flex-direction","flex-wrap","flex-flow","flex-align"], correct: "flex-wrap" },
      { question: "Which CSS unit is relative to the root font size?", options: ["em","px","rem","%"], correct: "rem" },
      { question: "What property adds a shadow to a box?", options: ["text-shadow","element-shadow","box-shadow","drop-shadow"], correct: "box-shadow" },
      { question: "Which pseudo-class targets the first child element?", options: [":first",":first-child",":child-first","::first"], correct: ":first-child" },
      { question: "Which CSS function is used for custom variables?", options: ["var()","env()","calc()","attr()"], correct: "var()" },
    ]
  },

  html: {
    name: 'HTML',
    emoji: '🌐',
    color: '#EF4444',
    questions: [
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Transfer Markup Language","Home Tool Markup Language"], correct: "Hyper Text Markup Language" },
      { question: "Which tag defines the document's body?", options: ["<main>","<content>","<body>","<html>"], correct: "<body>" },
      { question: "Which attribute is used to specify an image's alternative text?", options: ["title","alt","src","desc"], correct: "alt" },
      { question: "Which tag creates an unordered list?", options: ["<ol>","<list>","<ul>","<dl>"], correct: "<ul>" },
      { question: "What is the correct HTML tag for inserting a line break?", options: ["<lb>","<break>","<br>","<newline>"], correct: "<br>" },
      { question: "Which element is used for the largest heading?", options: ["<h6>","<heading>","<h1>","<head>"], correct: "<h1>" },
      { question: "Which HTML tag is used to define a hyperlink?", options: ["<link>","<a>","<href>","<url>"], correct: "<a>" },
      { question: "What is the correct HTML for creating a checkbox?", options: ['<input type="check">','<check>','<input type="checkbox">','<checkbox>'], correct: '<input type="checkbox">' },
      { question: "Which element defines the document's metadata?", options: ["<meta>","<head>","<header>","<data>"], correct: "<head>" },
      { question: "Which attribute specifies where a form's data is sent?", options: ["href","src","method","action"], correct: "action" },
      { question: "What does the 'defer' attribute do in a <script> tag?", options: ["Blocks rendering","Loads script asynchronously","Executes after HTML is parsed","Disables the script"], correct: "Executes after HTML is parsed" },
      { question: "Which HTML5 element defines navigation links?", options: ["<nav>","<menu>","<navigation>","<links>"], correct: "<nav>" },
    ]
  },

  javascript: {
    name: 'JavaScript',
    emoji: '⚡',
    color: '#EAB308',
    questions: [
      { question: "What is JavaScript?", options: ["Programming Language","Database","Server","Operating System"], correct: "Programming Language" },
      { question: "Which keyword declares a block-scoped variable?", options: ["var","let","const","define"], correct: "let" },
      { question: "What does '===' check in JavaScript?", options: ["Only value","Value and type","Only type","None of these"], correct: "Value and type" },
      { question: "Which method is used to parse a JSON string?", options: ["JSON.stringify()","JSON.read()","JSON.parse()","JSON.convert()"], correct: "JSON.parse()" },
      { question: "What is the output of typeof null?", options: ["null","undefined","object","boolean"], correct: "object" },
      { question: "Which method removes the last element from an array?", options: ["pop()","push()","shift()","splice()"], correct: "pop()" },
      { question: "What is a closure in JavaScript?", options: ["A loop construct","A function with access to its outer scope","An error type","A module"], correct: "A function with access to its outer scope" },
      { question: "Which event fires when the DOM is fully loaded?", options: ["onload","DOMContentLoaded","DOMReady","pageload"], correct: "DOMContentLoaded" },
      { question: "What does 'async/await' handle in JavaScript?", options: ["DOM manipulation","Styling","Asynchronous operations","Routing"], correct: "Asynchronous operations" },
      { question: "Which built-in method converts an array to a string?", options: ["toString()","join()","Both A and B","stringify()"], correct: "Both A and B" },
      { question: "What is the purpose of 'use strict' in JavaScript?", options: ["Enables strict type checking","Prevents use of undeclared variables","Speeds up execution","Enables ES6 features"], correct: "Prevents use of undeclared variables" },
      { question: "Which array method creates a new array with filtered elements?", options: ["map()","forEach()","filter()","reduce()"], correct: "filter()" },
    ]
  },

  php: {
    name: 'PHP',
    emoji: '🐘',
    color: '#6366F1',
    questions: [
      { question: "What does PHP stand for?", options: ["Personal Home Page","PHP: Hypertext Preprocessor","Private Hosted Page","Programmed Hyper Protocol"], correct: "PHP: Hypertext Preprocessor" },
      { question: "How do you start a PHP script?", options: ["<php>","<?php","<script php>","[php]"], correct: "<?php" },
      { question: "Which symbol is used for PHP variables?", options: ["@","#","$","%"], correct: "$" },
      { question: "Which function outputs text in PHP?", options: ["console.log()","print_r()","echo","write()"], correct: "echo" },
      { question: "Which superglobal holds form POST data?", options: ["$_GET","$_POST","$_REQUEST","$_FORM"], correct: "$_POST" },
      { question: "How do you concatenate strings in PHP?", options: ["+","&",".","||"], correct: "." },
      { question: "Which function returns the length of an array in PHP?", options: ["length()","count()","size()","sizeof()"], correct: "count()" },
      { question: "Which PHP function opens a file?", options: ["open()","fopen()","file_open()","readfile()"], correct: "fopen()" },
      { question: "What is the correct way to create a PHP class?", options: ["object MyClass{}","def MyClass{}","class MyClass{}","new MyClass{}"], correct: "class MyClass{}" },
      { question: "Which PHP function checks if a variable is set?", options: ["isset()","defined()","exists()","has()"], correct: "isset()" },
      { question: "Which keyword is used for inheritance in PHP?", options: ["implements","inherits","extends","super"], correct: "extends" },
      { question: "Which function redirects in PHP?", options: ["redirect()","go()","header()","location()"], correct: "header()" },
    ]
  },

  /* ── Utility: Get randomized questions ─────────────────── */
  getQuestions(langKey, count = 10) {
    const lang = this[langKey];
    if (!lang) return [];
    const shuffled = [...lang.questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  },

  getLangInfo(langKey) {
    const lang = this[langKey];
    if (!lang) return null;
    return { name: lang.name, emoji: lang.emoji, color: lang.color };
  },

  getAllLanguages() {
    return ['c','python','java','css','html','javascript','php'].map(key => ({
      key,
      name: this[key].name,
      emoji: this[key].emoji,
      color: this[key].color,
      count: this[key].questions.length,
    }));
  },
};
