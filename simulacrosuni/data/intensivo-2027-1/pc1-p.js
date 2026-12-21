// Primera PC del Intensivo 2027-1. Claves suministradas; sin desarrollos.
import QUESTIONS from './questions.js?v=1';
import FIGS from './figs-pc1.js?v=1';
const ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52];
const DATA = {
  "id": "pc1-p",
  "sections": [
    [
      "Razonamiento matemático",
      1,
      4
    ],
    [
      "Aritmética",
      5,
      10
    ],
    [
      "Álgebra",
      11,
      16
    ],
    [
      "Geometría",
      17,
      22
    ],
    [
      "Trigonometría",
      23,
      28
    ],
    [
      "Física",
      29,
      35
    ],
    [
      "Química",
      36,
      42
    ],
    [
      "Razonamiento verbal",
      43,
      45
    ],
    [
      "Lenguaje",
      46,
      48
    ],
    [
      "Economía",
      49,
      50
    ],
    [
      "Historia",
      51,
      52
    ]
  ],
  "key": "RUNEQUFBQkFCRUFDQ0FDQ0JCQ0RDQkJDREVEQ0NEQURDRUFCQkJBQURCQ0RDREJFRUJFQg=="
};
export default {...DATA, svgs: FIGS, questions: ORDER.map(n => ({...QUESTIONS[n - 1], sourceQuestionP: n}))};
