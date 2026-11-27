const saoPauloYear = new Intl.DateTimeFormat("pt-BR", {
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

export function getSaoPauloYear() {
  return Number(saoPauloYear.format(new Date()));
}
