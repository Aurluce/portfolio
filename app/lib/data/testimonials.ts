export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  photo: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Jean-Claude Mvondo',
    role: 'Developpeur Full Stack',
    company: 'SIGERIS',
    photo: '/images/testimonials/jean.jpg',
    quote: 'Archile est un développeur exceptionnel. Sa capacité à comprendre les problèmes complexes et à proposer des solutions élégantes est remarquable.',
  },
  {
    id: 2,
    name: 'Alexie Kamga',
    role: 'Responsable RH',
    company: 'ENEO',
    photo: '/images/testimonials/marie.jpg',
    quote: 'Un professionnel très compétent et fiable. Les applications développées par Archile ont considérablement amélioré notre productivité.',
  },
  {
    id: 3,
    name: 'Paul Essomba',
    role: 'CEO',
    company: 'Schekina',
    photo: '/images/testimonials/paul.jpg',
    quote: 'Travailler avec Archile a été une expérience formidable. Il est créatif, rigoureux et toujours à l\'écoute des besoins du client.',
  },
];