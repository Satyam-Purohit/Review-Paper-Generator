function generatePaper() {
  const topic = document.getElementById("topicInput").value || "Brand Management";
  const output = document.getElementById("output");

  // Random fake citations
  const authors = ["Smith", "Johnson", "Lee", "Patel", "Garcia", "Brown", "Khan", "Nguyen"];
  const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024];
  
  function randomCitation() {
    return authors[Math.floor(Math.random() * authors.length)] + " (" +
           years[Math.floor(Math.random() * years.length)] + ")";
  }

  const draft = `
Title: A Review on ${topic}

Abstract:
This review explores the landscape of ${topic}, summarizing recent advances, theoretical debates, and managerial implications. The study highlights the gaps in literature and proposes directions for future research (${randomCitation()}).

Introduction:
The role of ${topic} has become central in academic and industry discourse. Scholars have emphasized its impact on strategy, consumer engagement, and sustainable growth (${randomCitation()}; ${randomCitation()}).

Literature Review:
Recent studies show multiple perspectives on ${topic}, including consumer-centric, organizational, and technological lenses (${randomCitation()}). However, inconsistencies remain in measurement frameworks and methodological approaches (${randomCitation()}).

Methodology:
This review follows a structured process of literature collection, classification, and synthesis (${randomCitation()}). Articles were sourced from databases such as Scopus, Web of Science, and Google Scholar.

Discussion:
Findings reveal recurring patterns, such as the growing importance of digital transformation and AI-enabled analytics (${randomCitation()}). Yet, research gaps exist in cross-cultural contexts and longitudinal impacts (${randomCitation()}).

Conclusion:
This review underscores the significance of ${topic} for both scholars and practitioners. Future research must integrate interdisciplinary approaches to advance the field (${randomCitation()}).

References:
- ${authors[0]}, A. (${years[0]}). Key Contributions to ${topic}. Journal of Business Research.
- ${authors[1]}, B. (${years[1]}). Rethinking ${topic}. International Journal of Management.
- ${authors[2]}, C. (${years[2]}). Advances in ${topic}. Marketing Science Review.
- ${authors[3]}, D. (${years[3]}). Theoretical Perspectives on ${topic}. Academy of Management Review.
- ${authors[4]}, E. (${years[4]}). Empirical Studies of ${topic}. Journal of Consumer Research.
  `;

  output.textContent = draft;
}
