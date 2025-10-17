// Script para cambiar entre tema claro y oscuro
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark');

    // Cambia el texto del botón según el tema
    if (body.classList.contains('dark')) {
        toggleButton.textContent = 'Modo Claro';
    } else {
        toggleButton.textContent = 'Cambiar Tema';
    }
});
