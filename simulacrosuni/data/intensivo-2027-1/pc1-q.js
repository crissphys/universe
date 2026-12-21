// Primera PC del Intensivo 2027-1. Claves suministradas; sin desarrollos.
import QUESTIONS from './questions.js?v=1';
import FIGS from './figs-pc1.js?v=1';
const ORDER = [1, 4, 3, 2, 6, 7, 8, 5, 10, 9, 12, 15, 11, 13, 16, 14, 21, 19, 22, 17, 18, 20, 24, 25, 26, 27, 23, 28, 29, 33, 30, 31, 35, 32, 34, 41, 38, 42, 40, 36, 39, 37, 45, 44, 43, 47, 48, 46, 49, 50, 51, 52];
const DATA = {
  "id": "pc1-q",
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
  "key": "RUNEQUJBQUVCQUNBQkNBQ0NDQ0JCQkRDRERFRENDQ0FCQUVEQUJBQkJERENFQ0RCRUJFQg=="
};
export default {...DATA, svgs: FIGS, questions: ORDER.map(n => ({...QUESTIONS[n - 1], sourceQuestionP: n}))};
