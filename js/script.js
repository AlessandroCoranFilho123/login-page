(() => {
    "use strict";

    const form = document.getElementById("form-login");
    const feedback = form?.querySelector(".form-feedback");
    const esqueceuSenha = form?.querySelector(".esqueceu-senha");
    let feedbackTimer = null;

    function mostrarFeedback(mensagem) {
        if (!feedback) return;
        feedback.textContent = mensagem;
        feedback.classList.add("visivel");

        clearTimeout(feedbackTimer);
        feedbackTimer = setTimeout(() => feedback.classList.remove("visivel"), 4000);
    }

    if (form) {
        form.addEventListener("submit", (event) => {
            // Projeto demonstrativo: não há back-end para autenticar
            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            mostrarFeedback("Login realizado com sucesso! (demonstração sem back-end)");
            form.reset();
        });
    }

    if (esqueceuSenha) {
        esqueceuSenha.addEventListener("click", (event) => {
            event.preventDefault();
            mostrarFeedback("Recuperação de senha não está incluída nesta demonstração.");
        });
    }
})();
