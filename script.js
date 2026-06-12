document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const destino = document.querySelector(
            this.getAttribute('href')
        );

        destino.scrollIntoView({
            behavior: 'smooth'
        });

    });

});

window.addEventListener('load', () => {

    console.log('Projeto Agrinho 2026 carregado com sucesso!');

});
