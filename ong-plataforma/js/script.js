document.addEventListener("DOMContentLoaded", function () {

    const cpfInput = document.getElementById("cpf");
    const telefoneInput = document.getElementById("telefone");
    const cepInput = document.getElementById("cep");

    if (cpfInput) {
        cpfInput.addEventListener("input", function () {
            let value = cpfInput.value.replace(/\D/g, "");
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
            cpfInput.value = value;
        });
    }

    if (telefoneInput) {
        telefoneInput.addEventListener("input", function () {
            let value = telefoneInput.value.replace(/\D/g, "");
            if (value.length > 10) {
  
                value = value.replace(/(\d{2})(\d)/, "($1) $2");
                value = value.replace(/(\d{5})(\d{4})$/, "$1-$2");
            } else {

                value = value.replace(/(\d{2})(\d)/, "($1) $2");
                value = value.replace(/(\d{4})(\d{4})$/, "$1-$2");
            }
            telefoneInput.value = value;
        });
    }

    if (cepInput) {
        cepInput.addEventListener("input", function () {
            let value = cepInput.value.replace(/\D/g, "");
            value = value.replace(/(\d{5})(\d{3})$/, "$1-$2");
            cepInput.value = value;
        });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const projetoParam = urlParams.get("projeto");
    const areaParam = urlParams.get("area");

    const projetoInput = document.getElementById("projeto");
    const areaSelect = document.getElementById("area");

    if (projetoParam && projetoInput) {
        let nomeProjeto = "";
        if (projetoParam === "sementes") nomeProjeto = "Sementes do Amanhã";
        if (projetoParam === "educar") nomeProjeto = "Educar para Transformar";
        if (projetoParam === "alimento") nomeProjeto = "Alimento na Mesa";
        projetoInput.value = nomeProjeto;
    }

    if (areaParam && areaSelect) {
        areaSelect.value = areaParam;
    }

});