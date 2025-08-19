 function toggleModo() {
      const body = document.body;
      const button = document.querySelector('.toggle-btn');

      body.classList.toggle('dark');

      if (body.classList.contains('dark')) {
        button.textContent = "☀️ Modo Claro";
      } else {
        button.textContent = "🌙 Modo Escuro";
      }
    }