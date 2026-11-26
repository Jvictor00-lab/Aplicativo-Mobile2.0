/*
  ARQUIVO: colors.js

  OBJETIVO:
  Centralizar todas as cores do aplicativo.

  Assim, podemos mudar a identidade visual
  sem precisar procurar as cores em vários arquivos.
*/

export const colors = {

  // CORES PRINCIPAIS DO APLICATIVO
  primary: "#1465ceff",
  success: "#2ebb61ff",
  danger: "#DC2626",
  purple: "#6508a3ff",
  secondary: "#a3a3a3ff",
  progress: "#22A447",
  warning: "#810202ff", 

  // PALETA DO TEMA CLARO
  light: {

    background: "#db4848ff",
    surface: "#ffffffff",
    text: "#000000ff",
    subtitle: "#000000ff",
    inputBackground: "#ce8686ff",
    border: "#5c0303ff",
    visor: "#b41b28ff",
    number: "#660515ff",
    progressTrack: "#440202ff",
    title: "#b11212ff",
    success: "#16A34A",

  },

  // PALETA DO TEMA ESCURO
  dark: {

    background: "#0F172A",
    surface: "#1E293B",
    text: "#F8FAFC",
    subtitle: "#CBD5E1",
    inputBackground: "#0F172A",
    border: "#475569",
    visor: "#334155",
    number: "#FFFFFF",
    progressTrack: "#475569",
    title: "#93C5FD",
    success: "#4ADE80",

  },

  // PALETA DO TEMA ROXO
  // Cores principais: fundo, cartão, texto e visor.
  purpleTheme: {

    background: "#3B0764",
    surface: "#581C87",
    text: "#FAF5FF",
    visor: "#6B21A8",

    // Complementos necessários para o restante da interface
    subtitle: "#D8B4FE",
    inputBackground: "#4C1D95",
    border: "#C084FC",
    number: "#FFFFFF",
    progressTrack: "#6B21A8",
    title: "#E9D5FF",
    success: "#86EFAC",

  },

};