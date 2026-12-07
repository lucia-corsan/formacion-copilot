export type EquipoMiembro = {
  nombre: string;
  rol: string;
  bio: string;
  area: string;
  linkedin: string;
  foto?: string;
  fotoOrigin?: string;
  iniciales?: string;
  colorFondo?: string;
  colorTexto?: string;
};

export const equipo: EquipoMiembro[] = [
  {
    nombre: "Lucía Cordero",
    rol: "Creadora del plan, Microsoft",
    bio: "Trabajo en Microsoft ayudando a clientes como tú a sacar partido a Copilot. He puesto en marcha este plan para que lo conviertas en tu mejor compañero de trabajo.",
    area: "Fundamentos, Agentes y Cowork",
    linkedin: "https://www.linkedin.com/in/luciacordero/",
    foto: "/img/lucia.png",
    fotoOrigin: "52% 32%",
  },
];
