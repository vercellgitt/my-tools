import { esEmpleadosComercioFaqs } from "@/components/localized-tools/es/calculadora-de-sueldo-empleados-de-comercio/faq";

export const esEmpleadosComercio = {
  slug: "calculadora-de-sueldo-empleados-de-comercio",
  translationKey: "calculadora-de-sueldo-empleados-de-comercio",
  title: "Calculadora de Sueldo Empleados de Comercio (Argentina)",
  description: "Calculadora de sueldos empleados de comercio (FAECYS CCT 130/75). Calcula básico, antigüedad, presentismo, horas extras 50% y 100%, no remunerativos y SAC.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora Sueldo Empleados de Comercio | CCT 130/75",
    metaDescription: "Calculadora de sueldos empleados de comercio (FAECYS CCT 130/75). Calcula básico, antigüedad, presentismo, horas extras 50% y 100%, no remunerativos y SAC.",
    keywords: [
      "calculadora de sueldos empleados de comercio",
      "calculadora de sueldos comercio",
      "calculadora empleados de comercio ignacio online",
      "calculadora faecys",
      "faecys calculadora",
      "calculador sueldos comercio",
      "calculador de sueldo empleado de comercio",
      "calculador de sueldo comercio",
      "calcular sueldo empleado de comercio",
      "ademys calculadora salarial",
      "calculadora salarial ademys"
    ],
    h1Title: "Calculadora de Sueldos Empleados de Comercio (FAECYS CCT 130/75)",
    faqs: esEmpleadosComercioFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-sueldo-empleados-de-comercio"),
};
