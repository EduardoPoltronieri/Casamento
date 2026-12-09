// CONFIGURAÇÃO DA SALA (Troque os IDs se quiser criar uma nova sessão limpa)
const SALA_ID = "casamentoMinoso2026";
const ID_NOIVO = "minosoNoivo2026";
const ID_NOIVA = "noivaMinoso2026";

const boxNoivo = document.getElementById("box-noivo");
const boxNoiva = document.getElementById("box-noiva");
const boxConvidados = document.getElementById("box-convidados");

const statusNoivo = document.getElementById("status-noivo");
const statusNoiva = document.getElementById("status-noiva");
const btnConvidado = document.getElementById("btn-sou-convidado");

function criarIframe(url) {
  const iframe = document.createElement("iframe");
  iframe.src = url;
  iframe.allow = "camera; microphone; fullscreen; display-capture; autoplay";
  return iframe;
}

function iniciarPalco() {
  boxNoivo.replaceChildren(
    criarIframe(`https://vdo.ninja/?view=${ID_NOIVO}&cleanoutput&autostart`)
  );

  boxNoiva.replaceChildren(
    criarIframe(`https://vdo.ninja/?view=${ID_NOIVA}&cleanoutput&autostart`)
  );

  boxConvidados.replaceChildren(
    criarIframe(`https://vdo.ninja/?room=${SALA_ID}&scene&cleanoutput&autostart`)
  );
}

document.querySelectorAll(".btn-entrar-papel").forEach((botao) => {
  botao.addEventListener("click", () => {
    const papel = botao.getAttribute("data-papel");

    if (papel === "noivo") {
      boxNoivo.replaceChildren(
        criarIframe(`https://vdo.ninja/?push=${ID_NOIVO}&autostart&cleanoutput`)
      );
      botao.textContent = "✓ Noivo ao vivo";
      botao.disabled = true;
      statusNoivo.textContent = "Transmitindo ao vivo";
      statusNoivo.classList.add("ativo");
    }

    if (papel === "noiva") {
      boxNoiva.replaceChildren(
        criarIframe(`https://vdo.ninja/?push=${ID_NOIVA}&autostart&cleanoutput`)
      );
      botao.textContent = "✓ Noiva ao vivo";
      botao.disabled = true;
      statusNoiva.textContent = "Transmitindo ao vivo";
      statusNoiva.classList.add("ativo");
    }
  });
});

btnConvidado.addEventListener("click", () => {
  boxConvidados.replaceChildren(
    criarIframe(`https://vdo.ninja/?room=${SALA_ID}&autostart&cleanoutput`)
  );
  btnConvidado.textContent = "✓ Você está ao vivo na plateia";
  btnConvidado.disabled = true;
});

iniciarPalco();