// CONFIGURAÇÃO DA SALA E FOTOS DE ESPERA
const SALA_ID = "casamentoMinoso2026";
const ID_NOIVO = "minosoNoivo2026";
const ID_NOIVA = "noivaMinoso2026";

// Coloque aqui o caminho ou link das fotos que você fez do Noivo e da Noiva
const FOTO_NOIVO = "assets/minozzo.jpeg";
const FOTO_NOIVA = "foto-noiva.jpeg";

const boxNoivo = document.getElementById("box-noivo");
const boxNoiva = document.getElementById("box-noiva");
const videoNoivo = document.getElementById("video-noivo");
const videoNoiva = document.getElementById("video-noiva");
const posterNoivo = document.getElementById("poster-noivo");
const posterNoiva = document.getElementById("poster-noiva");
const imgNoivo = document.getElementById("img-noivo");
const imgNoiva = document.getElementById("img-noiva");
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

// Configura a imagem de espera e esconde caso o arquivo não exista ou falhe
function configurarPoster(imgEl, posterEl, src) {
  if (!src) {
    posterEl.style.display = "none";
    return;
  }

  imgEl.src = src;
  imgEl.addEventListener("error", () => {
    posterEl.style.display = "none";
  });
}

// Esconde a foto de espera assim que o quadro entra no modo ao vivo
function esconderPoster(boxEl, posterEl) {
  boxEl.classList.add("ao-vivo");
  posterEl.style.display = "none";
}

function iniciarPalco() {
  configurarPoster(imgNoivo, posterNoivo, FOTO_NOIVO);
  configurarPoster(imgNoiva, posterNoiva, FOTO_NOIVA);

  videoNoivo.replaceChildren(
    criarIframe(`https://vdo.ninja/?view=${ID_NOIVO}&cleanoutput&autostart`)
  );

  videoNoiva.replaceChildren(
    criarIframe(`https://vdo.ninja/?view=${ID_NOIVA}&cleanoutput&autostart`)
  );

  boxConvidados.replaceChildren(
    criarIframe(`https://vdo.ninja/?room=${SALA_ID}&scene&cleanoutput&autostart`)
  );
}

// Escuta quando o VDO.Ninja informa que o stream ativo começou dentro do iframe
window.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;

  const streamId = data.streamID || data.id || data.UUID;
  const action = data.action || data.event;

  if (streamId === ID_NOIVO && (action === "push-started" || action === "view-started" || action === "active")) {
    esconderPoster(boxNoivo, posterNoivo);
    statusNoivo.textContent = "Transmitindo ao vivo";
    statusNoivo.classList.add("ativo");
  }

  if (streamId === ID_NOIVA && (action === "push-started" || action === "view-started" || action === "active")) {
    esconderPoster(boxNoiva, posterNoiva);
    statusNoiva.textContent = "Transmitindo ao vivo";
    statusNoiva.classList.add("ativo");
  }
});

document.querySelectorAll(".btn-entrar-papel").forEach((botao) => {
  botao.addEventListener("click", () => {
    const papel = botao.getAttribute("data-papel");

    if (papel === "noivo") {
      esconderPoster(boxNoivo, posterNoivo);
      videoNoivo.replaceChildren(
        criarIframe(`https://vdo.ninja/?push=${ID_NOIVO}&autostart&cleanoutput`)
      );
      botao.textContent = "✓ Noivo ao vivo";
      botao.disabled = true;
      statusNoivo.textContent = "Transmitindo ao vivo";
      statusNoivo.classList.add("ativo");
    }

    if (papel === "noiva") {
      esconderPoster(boxNoiva, posterNoiva);
      videoNoiva.replaceChildren(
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
