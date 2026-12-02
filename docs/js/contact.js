const CONTACT_ENDPOINT = "";
const endpoint = URL.canParse(CONTACT_ENDPOINT) ? new URL(CONTACT_ENDPOINT) : null;
const form = document.querySelector("#contact");
const status = document.querySelector("#form-status");
const button = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (endpoint?.protocol !== "https:") return;
  button.disabled = true;
  status.removeAttribute("data-error");
  status.textContent = "送信中…";

  try {
    const data = Object.fromEntries(new FormData(form));
    const response = await fetch(endpoint, {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const message = response.status === 400
        ? "入力内容と同意欄をご確認ください。"
        : "送信できませんでした。時間をおいて、もう一度お試しください。";
      throw new Error(message);
    }

    form.reset();
    status.textContent = "お問い合わせを受け付けました。";
  } catch (error) {
    status.setAttribute("data-error", "");
    status.textContent = error instanceof TypeError
      ? "受付先に接続できませんでした。時間をおいて、もう一度お試しください。"
      : error.message;
  } finally {
    button.disabled = false;
    status.focus();
  }
});

if (endpoint?.protocol === "https:") {
  form.querySelector("fieldset").disabled = false;
  document.querySelector("#contact-note").textContent = "必須項目を入力し、個人情報の取り扱いに同意して送信してください。";
}
