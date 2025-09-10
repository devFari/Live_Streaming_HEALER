document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os elementos com o atributo 'data-script'
    const buttons = document.querySelectorAll('[data-script]');

    buttons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Previne o comportamento padrão da tag <a>
            event.preventDefault();

            const scriptName = button.getAttribute('data-script');

            if (scriptName) {
                runScript(scriptName);
            }
        });
    });
});

function runScript(scriptName) {
    fetch(`/run-bat/${scriptName}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                console.log(data.message);
                alert(data.message);
            } else {
                console.error(data.message);
                alert(data.message);
            }
        })
        .catch(error => {
            console.error('Erro de rede:', error);
            alert('Erro de conexão com o servidor. Verifique se o servidor está rodando.');
        });
}