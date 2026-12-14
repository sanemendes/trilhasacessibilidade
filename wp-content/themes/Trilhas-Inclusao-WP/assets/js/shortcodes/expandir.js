const shortcodes = document.querySelectorAll('.box-transcricao');
shortcodes.forEach((box, index) => {
    const shortcodeId = index + 1;
    const toggleButton = document.getElementById(`expandir-${shortcodeId}`);
    const divTranscricao = document.getElementById(`transcricao-${shortcodeId}`);
    const textoBotao = document.getElementById(`textoExpandir-${shortcodeId}`);
    const seta = document.getElementById(`expandirSeta-${shortcodeId}`);
    
    const scrollHeight = divTranscricao.scrollHeight;

    // Verifica se a altura é menor que 150px
    if (scrollHeight < 150) {
        divTranscricao.style.setProperty('--after-display', 'none');
        toggleButton.style.display = 'none';
    }

    toggleButton.addEventListener('click', () => {
        const maxHeight = window.getComputedStyle(divTranscricao).getPropertyValue('max-height');

        if (maxHeight === '150px') {
            divTranscricao.style.maxHeight = 'none';
            // textoBotao.textContent = 'Clique para retrair';
            seta.classList.add('rotated');
            divTranscricao.style.setProperty('--after-display', 'none');
            // acessibilidade: marca o botão como expandido
            toggleButton.setAttribute('aria-expanded', 'true');
        } else {
            divTranscricao.style.maxHeight = '150px';
            // textoBotao.textContent = 'Clique para expandir';
            seta.classList.remove('rotated');
            divTranscricao.style.setProperty('--after-display', 'block');
            // acessibilidade: marca o botão como recolhido
            toggleButton.setAttribute('aria-expanded', 'false');
        }
    });

    // Aplica o display: none ao pseudo-elemento ::after
    const styleSheet = document.styleSheets[0];
    styleSheet.insertRule(`#transcricao-${shortcodeId}::after { display: var(--after-display); }`, styleSheet.cssRules.length);
});