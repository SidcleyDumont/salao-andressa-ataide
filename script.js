document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });

  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "☰";
  }));

  document.querySelector("#year").textContent = new Date().getFullYear();

  const dateInput = document.querySelector("#preferred-date");
  if (dateInput) {
    const now = new Date();
    dateInput.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  const form = document.querySelector("#booking-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const config = window.SALAO_CONFIG || {};
    const number = String(config.whatsappNumber || "");
    const feedback = document.querySelector("#form-feedback");

    if (!/^\d{12,13}$/.test(number) || /^550{10,11}$/.test(number)) {
      feedback.textContent = "O WhatsApp do salão ainda não foi configurado. Atualize config.js antes do teste.";
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const date = String(data.get("date") || "").trim();
    const time = String(data.get("time") || "").trim();
    const notes = String(data.get("notes") || "").trim();
    const formattedDate = date ? new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR") : "Não informada";

    const message = [
      `Olá! Gostaria de solicitar um horário no ${config.businessName || "salão"}.`,
      "",
      `Nome: ${name}`,
      `Telefone: ${phone}`,
      `Serviço desejado: ${service}`,
      `Data preferida: ${formattedDate}`,
      `Horário preferido: ${time}`,
      notes ? `Observações: ${notes}` : "",
      "",
      "Entendo que a data e o horário dependem de confirmação da equipe."
    ].filter(Boolean).join("\n");

    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    feedback.textContent = "Solicitação preparada. Conclua o envio no WhatsApp; o salão confirmará a disponibilidade.";
  });
});
