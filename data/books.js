const CIRO_BOOKS = [
  {
    id: "book-1",
    title: "Book 1: Foundation Lessons",
    chapters: [
      {
        id: "ch-1",
        title: "Chapter 1: Getting Started",
        explain: `
          <h4>Welcome to Chapter 1</h4>
          <p>Replace this text with your full lesson explanation from Teacher Ciro. You can use paragraphs, bold text, and bullet points.</p>
          <ul>
            <li><strong>Key Point 1:</strong> Write your first concept here.</li>
            <li><strong>Key Point 2:</strong> Add examples or Burmese/English notes here.</li>
          </ul>
        `,
        qa: [
          {
            q: "What is the main focus of Chapter 1?",
            a: "Understanding the foundational concepts before moving to practice exercises."
          },
          {
            q: "Who teaches this course?",
            a: "Teacher Ciro on Ciro-Edu."
          }
        ],
        exercises: [
          {
            question: "Which platform are you using for this lesson?",
            options: ["Ciro-Edu", "Random Site", "None"],
            answer: 0
          },
          {
            question: "Where should you check if you have a question about a lesson?",
            options: ["Q&A Tab", "Logout Button", "Close Browser"],
            answer: 0
          }
        ]
      }
    ]
  }
];
