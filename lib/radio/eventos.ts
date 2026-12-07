export const EVENTO_RADIO = "radio-abrir";

export function abrirRadio(estacao?: string) {
  window.dispatchEvent(new CustomEvent<{ estacao?: string }>(EVENTO_RADIO, { detail: { estacao } }));
}
