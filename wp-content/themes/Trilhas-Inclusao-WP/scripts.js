document.addEventListener('DOMContentLoaded', function () {
    var smallFontButtons = document.querySelectorAll('.font-size-button-small');
    var largeFontButtons = document.querySelectorAll('.font-size-button-large');
    var contrasteButtons = document.querySelectorAll('.contraste-button');
    
    contrasteButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark-mode');
            document.body.classList.toggle('contraste');
            localStorage.setItem('contraste', document.documentElement.classList.contains('dark-mode'));
        }); 
    });
    
    if (localStorage.getItem('contraste') == 'true') {
        document.documentElement.classList.add('dark-mode');
        document.body.classList.add('contraste');
    }
    
    if (localStorage.getItem('fonte') != null) {
        document.documentElement.style.fontSize = localStorage.getItem('fonte') + "px";
    }
    
    if (localStorage.getItem('fonte') == 16) {
        localStorage.removeItem('fonte');
    }
    
    
    
    
    smallFontButtons.forEach(button => {
        button.addEventListener('click', () => {
            console.log('clicou');
            let fonteSize = localStorage.getItem('fonte') ?? 16;
    
            if (fonteSize > 10) {
                document.documentElement.style.fontSize = fonteSize - 2 + "px";
                localStorage.setItem('fonte', parseInt(fonteSize) - 2);
            }
        });
    });
    
    largeFontButtons.forEach(button => {
        button.addEventListener('click', () => {
            let fonteSize = localStorage.getItem('fonte') ?? 16;
    
            if (fonteSize < 20) {
                document.documentElement.style.fontSize = parseInt(fonteSize) + 2 + "px";
                localStorage.setItem('fonte', parseInt(fonteSize) + 2);
            }
        });
    });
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
            } else {
                divTranscricao.style.maxHeight = '150px';
                // textoBotao.textContent = 'Clique para expandir';
                seta.classList.remove('rotated');
                divTranscricao.style.setProperty('--after-display', 'block');
            }
        });
    
        // Aplica o display: none ao pseudo-elemento ::after
        const styleSheet = document.styleSheets[0];
        styleSheet.insertRule(`#transcricao-${shortcodeId}::after { display: var(--after-display); }`, styleSheet.cssRules.length);
    });
});