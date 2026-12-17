// =====================================================================
// FLIGHT CONTROL · Configuração
// Os dois apps (piloto e administrativo) leem este arquivo.
// Troque só os dois valores entre aspas abaixo, com os dados do Supabase
// (Project Settings > API). A chave "publishable" / "anon" é pública por
// natureza: quem protege os dados são as regras de segurança do banco.
// =====================================================================
window.FC_CONFIG = {
  url: "https://iveeifepvydieegewxap.supabase.co",
  key: "sb_publishable_WAAGCRreEAhxUEiV2EzI4w_wLF6fmF1",
  dominio: "flightcontrol.app" // usado para montar o login: caua -> caua@flightcontrol.app
};
