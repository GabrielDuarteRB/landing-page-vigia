/**
 * Google Apps Script — Webhook da lista de espera VIGIA
 * -------------------------------------------------------
 * 1. Crie uma Google Sheet nova (ex: "VIGIA — Lista de Espera").
 * 2. Crie um cabeçalho na primeira linha com as colunas (NESTA ORDEM):
 *
 *      timestamp | nome | email | whatsapp | price_range | source | user_agent | referrer
 *
 * 3. No menu: Extensões → Apps Script.
 * 4. Cole o conteúdo deste arquivo no editor, salvando como projeto.
 * 5. Clique em Implantar → Nova implantação → App da Web.
 *      - Executar como: Eu
 *      - Quem tem acesso: Qualquer pessoa
 * 6. Copie a URL gerada (termina em /exec) e cole em
 *      NEXT_PUBLIC_WAITLIST_WEBHOOK_URL no .env do projeto VIGIA.
 *
 * Cada submissão do formulário da LP vira uma nova linha na planilha.
 * O usuário da LP preenche UM único campo (contato) que pode ser email
 * OU WhatsApp — aqui eles são salvos em colunas separadas (uma sempre
 * vazia, exceto se você evoluir o form pra aceitar os dois).
 */

const SHEET_NAME = "Leads"; // ajuste se sua aba tiver outro nome

function doPost(e) {
  try {
    const sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME) ||
      SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.nome || "",
      data.email || "",
      data.whatsapp || "",
      data.price_range || "",
      data.source || "",
      data.user_agent || "",
      data.referrer || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Necessário para o Apps Script aceitar a verificação inicial.
function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, message: "VIGIA webhook ativo" })
  ).setMimeType(ContentService.MimeType.JSON);
}
