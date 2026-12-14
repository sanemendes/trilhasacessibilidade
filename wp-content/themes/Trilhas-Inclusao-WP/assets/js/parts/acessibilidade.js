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