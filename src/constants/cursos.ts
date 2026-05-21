export type Curso = {
  id: string;
  nome: string;
  nivel: string;
  descricao: string;
};

export const cursos: Curso[] = [
  {
    id: 'informatica',
    nome: 'Informática',
    nivel: 'Técnico Integrado',
    descricao:
      'Forma profissionais para desenvolver, manter e dar suporte a sistemas computacionais, redes e aplicações.',
  },
  {
    id: 'apicultura',
    nome: 'Apicultura',
    nivel: 'Técnico',
    descricao:
      'Capacita para a criação racional de abelhas, manejo de colmeias e produção de mel e derivados.',
  },
  {
    id: 'alimentos',
    nome: 'Alimentos',
    nivel: 'Técnico',
    descricao:
      'Atua no processamento, na conservação e no controle de qualidade na produção de alimentos.',
  },
  {
    id: 'quimica',
    nome: 'Química',
    nivel: 'Técnico',
    descricao:
      'Prepara para análises laboratoriais, controle de processos químicos e industriais.',
  },
  {
    id: 'ads',
    nome: 'ADS',
    nivel: 'Tecnólogo',
    descricao:
      'Análise e Desenvolvimento de Sistemas: forma desenvolvedores de software, web e mobile.',
  },
];
