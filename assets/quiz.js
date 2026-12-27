// Usage: <div class="quiz" id="x"></div> then
// makeQuiz("x", [{ q, options: [..], answer: index, why }])
function makeQuiz(id, questions) {
  const root = document.getElementById(id);
  questions.forEach((item, n) => {
    const set = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = `${n + 1}. ${item.q}`;
    const options = document.createElement("div");
    options.className = "options";
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    feedback.setAttribute("aria-live", "polite");
    item.options.forEach((text, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.addEventListener("click", () => {
        const right = i === item.answer;
        button.className = right ? "right" : "wrong";
        feedback.textContent = right ? `Yes. ${item.why}` : "Not that one. Think it through and try again.";
      });
      options.append(button);
    });
    set.append(legend, options, feedback);
    root.append(set);
  });
}
