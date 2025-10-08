// Alterna conteúdo "Ver mais / Ver menos"

document.querySelectorAll('.toggle-content').forEach(button => {
  button.addEventListener('click', () => {
    const content = button.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
      button.innerHTML = "Ver mais";
    } else {
      content.style.display = "block";
      button.innerHTML = "Ver menos";
      
    }
  });
});
