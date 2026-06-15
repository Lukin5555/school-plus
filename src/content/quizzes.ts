import type { QuizQuestion, Test } from "@/lib/types";

/**
 * Quick "Понял?" checks shown inside a topic page (3 questions each), keyed by
 * topic id.
 */
export const understandChecks: Record<string, QuizQuestion[]> = {
  "linejnye-uravneniya": [
    {
      id: "lu-uc-1",
      text: "Сколько корней имеет уравнение 2x + 4 = 0?",
      options: ["Ноль", "Один", "Два", "Бесконечно много"],
      correctIndex: 1,
      explanation:
        "Линейное уравнение вида ax + b = 0 при a ≠ 0 имеет ровно один корень: x = −b/a.",
    },
    {
      id: "lu-uc-2",
      text: "Чему равен корень уравнения 3x = 12?",
      options: ["3", "4", "9", "36"],
      correctIndex: 1,
      explanation: "Делим обе части на 3: x = 12 / 3 = 4.",
    },
    {
      id: "lu-uc-3",
      text: "Уравнение 0·x = 5 имеет...",
      options: ["один корень", "два корня", "нет корней", "любое число корнем"],
      correctIndex: 2,
      explanation:
        "Произведение 0·x всегда равно 0, поэтому равенство 0 = 5 невозможно — корней нет.",
    },
  ],
  "kvadratnye-uravneniya": [
    {
      id: "ku-uc-1",
      text: "Чему равен дискриминант уравнения x² − 5x + 6 = 0?",
      options: ["1", "−1", "25", "49"],
      correctIndex: 0,
      explanation: "D = b² − 4ac = (−5)² − 4·1·6 = 25 − 24 = 1.",
    },
    {
      id: "ku-uc-2",
      text: "Сколько корней, если дискриминант D < 0?",
      options: ["Два", "Один", "Ноль (в действительных числах)", "Бесконечно"],
      correctIndex: 2,
      explanation:
        "При D < 0 квадратный корень из отрицательного числа не извлекается среди действительных чисел — корней нет.",
    },
    {
      id: "ku-uc-3",
      text: "По теореме Виета для x² + px + q = 0 сумма корней равна...",
      options: ["q", "−q", "p", "−p"],
      correctIndex: 3,
      explanation: "По теореме Виета x₁ + x₂ = −p, а x₁·x₂ = q.",
    },
  ],
  progressii: [
    {
      id: "pr-uc-1",
      text: "В арифметической прогрессии разность d — это...",
      options: [
        "отношение соседних членов",
        "разность соседних членов",
        "сумма всех членов",
        "первый член",
      ],
      correctIndex: 1,
      explanation: "В арифметической прогрессии каждый следующий член отличается на d: aₙ₊₁ = aₙ + d.",
    },
    {
      id: "pr-uc-2",
      text: "Чему равен 5-й член прогрессии: 2, 5, 8, ...?",
      options: ["11", "14", "15", "17"],
      correctIndex: 1,
      explanation: "d = 3, a₅ = a₁ + 4d = 2 + 12 = 14.",
    },
    {
      id: "pr-uc-3",
      text: "Геометрическая прогрессия задаётся...",
      options: [
        "разностью d",
        "знаменателем q",
        "суммой S",
        "номером n",
      ],
      correctIndex: 1,
      explanation: "В геометрической прогрессии каждый член умножается на знаменатель q: bₙ₊₁ = bₙ · q.",
    },
  ],
  "teorema-pifagora": [
    {
      id: "tp-uc-1",
      text: "Теорема Пифагора связывает стороны какого треугольника?",
      options: ["Любого", "Равностороннего", "Прямоугольного", "Тупоугольного"],
      correctIndex: 2,
      explanation: "Теорема Пифагора справедлива только для прямоугольного треугольника.",
    },
    {
      id: "tp-uc-2",
      text: "Гипотенуза равна 5, катет 3. Чему равен второй катет?",
      options: ["2", "4", "8", "16"],
      correctIndex: 1,
      explanation: "b = √(5² − 3²) = √(25 − 9) = √16 = 4.",
    },
    {
      id: "tp-uc-3",
      text: "Что такое гипотенуза?",
      options: [
        "Меньшая сторона",
        "Сторона напротив прямого угла",
        "Любая сторона",
        "Высота",
      ],
      correctIndex: 1,
      explanation: "Гипотенуза — самая длинная сторона, лежащая напротив прямого угла.",
    },
  ],
  "ploschadi-figur": [
    {
      id: "pf-uc-1",
      text: "Площадь прямоугольника со сторонами 4 и 6 равна...",
      options: ["10", "20", "24", "48"],
      correctIndex: 2,
      explanation: "S = a · b = 4 · 6 = 24.",
    },
    {
      id: "pf-uc-2",
      text: "Площадь треугольника вычисляется как...",
      options: ["a·b", "½·a·h", "a²", "2·a·h"],
      correctIndex: 1,
      explanation: "Площадь треугольника равна половине произведения основания на высоту: S = ½·a·h.",
    },
    {
      id: "pf-uc-3",
      text: "Площадь круга радиуса r равна...",
      options: ["2πr", "πr²", "πd", "r²"],
      correctIndex: 1,
      explanation: "Площадь круга S = πr².",
    },
  ],
  "zakony-nyutona": [
    {
      id: "zn-uc-1",
      text: "Второй закон Ньютона записывается как...",
      options: ["F = ma", "E = mc²", "F = mg", "p = mv"],
      correctIndex: 0,
      explanation: "Второй закон Ньютона: ускорение пропорционально силе — F = ma.",
    },
    {
      id: "zn-uc-2",
      text: "Первый закон Ньютона — это закон...",
      options: ["сохранения энергии", "инерции", "всемирного тяготения", "Ома"],
      correctIndex: 1,
      explanation: "Первый закон Ньютона называют законом инерции.",
    },
    {
      id: "zn-uc-3",
      text: "Сила 10 Н действует на тело массой 2 кг. Ускорение равно...",
      options: ["2 м/с²", "5 м/с²", "12 м/с²", "20 м/с²"],
      correctIndex: 1,
      explanation: "a = F / m = 10 / 2 = 5 м/с².",
    },
  ],
  "elektricheskij-tok": [
    {
      id: "et-uc-1",
      text: "Закон Ома для участка цепи: I = ...",
      options: ["U·R", "U / R", "R / U", "U + R"],
      correctIndex: 1,
      explanation: "Сила тока прямо пропорциональна напряжению и обратно пропорциональна сопротивлению: I = U / R.",
    },
    {
      id: "et-uc-2",
      text: "В чём измеряется сила тока?",
      options: ["Вольт", "Ом", "Ампер", "Ватт"],
      correctIndex: 2,
      explanation: "Сила тока измеряется в амперах (А).",
    },
    {
      id: "et-uc-3",
      text: "При U = 12 В и R = 4 Ом сила тока равна...",
      options: ["3 А", "8 А", "16 А", "48 А"],
      correctIndex: 0,
      explanation: "I = U / R = 12 / 4 = 3 А.",
    },
  ],
  "periodicheskij-zakon": [
    {
      id: "pz-uc-1",
      text: "Периодический закон открыл...",
      options: ["Ньютон", "Менделеев", "Бор", "Резерфорд"],
      correctIndex: 1,
      explanation: "Периодический закон сформулировал Д. И. Менделеев в 1869 году.",
    },
    {
      id: "pz-uc-2",
      text: "Номер периода показывает число...",
      options: [
        "протонов",
        "электронных слоёв (оболочек)",
        "нейтронов",
        "изотопов",
      ],
      correctIndex: 1,
      explanation: "Номер периода равен числу электронных слоёв атома.",
    },
    {
      id: "pz-uc-3",
      text: "Свойства элементов зависят от...",
      options: [
        "массы ядра линейно",
        "заряда ядра периодически",
        "числа нейтронов",
        "цвета вещества",
      ],
      correctIndex: 1,
      explanation: "Свойства элементов находятся в периодической зависимости от заряда их ядер.",
    },
  ],
  "drevnij-mir": [
    {
      id: "dm-uc-1",
      text: "Одна из первых цивилизаций возникла в...",
      options: ["Антарктиде", "Междуречье (Месопотамия)", "Австралии", "Сибири"],
      correctIndex: 1,
      explanation: "Шумерская цивилизация в Междуречье — одна из древнейших.",
    },
    {
      id: "dm-uc-2",
      text: "Письменность шумеров называется...",
      options: ["иероглифы", "клинопись", "латиница", "руны"],
      correctIndex: 1,
      explanation: "Шумеры использовали клинопись — знаки выдавливались на глиняных табличках.",
    },
    {
      id: "dm-uc-3",
      text: "Пирамиды строили в Древнем(ей)...",
      options: ["Греции", "Риме", "Египте", "Индии"],
      correctIndex: 2,
      explanation: "Знаменитые пирамиды — наследие Древнего Египта.",
    },
  ],
};

/** Full tests. Each topic has a corresponding full test. */
export const tests: Test[] = [
  {
    id: "test-linejnye-uravneniya",
    subjectId: "algebra",
    topicId: "linejnye-uravneniya",
    title: "Линейные уравнения — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-lu-1",
        text: "Решите уравнение: 5x − 10 = 0.",
        options: ["x = 0", "x = 2", "x = −2", "x = 5"],
        correctIndex: 1,
        explanation: "5x = 10 ⇒ x = 10 / 5 = 2.",
      },
      {
        id: "t-lu-2",
        text: "Решите уравнение: 2(x − 3) = 4.",
        options: ["x = 1", "x = 3", "x = 5", "x = 7"],
        correctIndex: 2,
        explanation: "2x − 6 = 4 ⇒ 2x = 10 ⇒ x = 5.",
      },
      {
        id: "t-lu-3",
        text: "При каком a уравнение ax = 6 не имеет решений?",
        options: ["a = 6", "a = 1", "a = 0", "a = −6"],
        correctIndex: 2,
        explanation: "Если a = 0, получаем 0 = 6 — противоречие, корней нет.",
      },
      {
        id: "t-lu-4",
        text: "Решите: x/2 + 1 = 4.",
        options: ["x = 3", "x = 6", "x = 8", "x = 10"],
        correctIndex: 1,
        explanation: "x/2 = 3 ⇒ x = 6.",
      },
      {
        id: "t-lu-5",
        text: "Сумма числа и его удвоенного значения равна 12. Найдите число.",
        options: ["2", "4", "6", "8"],
        correctIndex: 1,
        explanation: "x + 2x = 12 ⇒ 3x = 12 ⇒ x = 4.",
      },
    ],
  },
  {
    id: "test-kvadratnye-uravneniya",
    subjectId: "algebra",
    topicId: "kvadratnye-uravneniya",
    title: "Квадратные уравнения — полный тест",
    durationSec: 360,
    xpReward: 60,
    questions: [
      {
        id: "t-ku-1",
        text: "Найдите корни: x² − 5x + 6 = 0.",
        options: ["1 и 6", "2 и 3", "−2 и −3", "0 и 5"],
        correctIndex: 1,
        explanation: "D = 1, x = (5 ± 1)/2 ⇒ x₁ = 3, x₂ = 2.",
      },
      {
        id: "t-ku-2",
        text: "Сколько корней у x² + 4 = 0 (в действительных числах)?",
        options: ["0", "1", "2", "Бесконечно"],
        correctIndex: 0,
        explanation: "x² = −4 не имеет действительных решений, D < 0.",
      },
      {
        id: "t-ku-3",
        text: "Найдите дискриминант 2x² + 3x − 2 = 0.",
        options: ["1", "9", "25", "−7"],
        correctIndex: 2,
        explanation: "D = 3² − 4·2·(−2) = 9 + 16 = 25.",
      },
      {
        id: "t-ku-4",
        text: "По теореме Виета для x² − 7x + 12 = 0 произведение корней равно...",
        options: ["−7", "7", "12", "−12"],
        correctIndex: 2,
        explanation: "x₁·x₂ = q = 12 (а сумма = 7).",
      },
    ],
  },
  {
    id: "test-progressii",
    subjectId: "algebra",
    topicId: "progressii",
    title: "Прогрессии — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-pr-1",
        text: "Найдите 10-й член прогрессии 3, 7, 11, ...",
        options: ["36", "39", "40", "43"],
        correctIndex: 1,
        explanation: "d = 4, a₁₀ = 3 + 9·4 = 39.",
      },
      {
        id: "t-pr-2",
        text: "Сумма первых 5 членов: 2, 4, 6, 8, 10 равна...",
        options: ["20", "25", "30", "40"],
        correctIndex: 2,
        explanation: "S = (2 + 10)/2 · 5 = 6 · 5 = 30.",
      },
      {
        id: "t-pr-3",
        text: "Знаменатель геометрической прогрессии 3, 6, 12, ... равен...",
        options: ["2", "3", "4", "6"],
        correctIndex: 0,
        explanation: "q = 6/3 = 2.",
      },
    ],
  },
  {
    id: "test-teorema-pifagora",
    subjectId: "geometry",
    topicId: "teorema-pifagora",
    title: "Теорема Пифагора — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-tp-1",
        text: "Катеты 6 и 8. Чему равна гипотенуза?",
        options: ["10", "12", "14", "48"],
        correctIndex: 0,
        explanation: "c = √(6² + 8²) = √100 = 10.",
      },
      {
        id: "t-tp-2",
        text: "Гипотенуза 13, катет 5. Второй катет равен...",
        options: ["8", "10", "12", "18"],
        correctIndex: 2,
        explanation: "b = √(13² − 5²) = √144 = 12.",
      },
      {
        id: "t-tp-3",
        text: "Какой треугольник со сторонами 3, 4, 5?",
        options: ["Тупоугольный", "Прямоугольный", "Остроугольный", "Равносторонний"],
        correctIndex: 1,
        explanation: "3² + 4² = 5², значит треугольник прямоугольный.",
      },
    ],
  },
  {
    id: "test-ploschadi-figur",
    subjectId: "geometry",
    topicId: "ploschadi-figur",
    title: "Площади фигур — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-pf-1",
        text: "Площадь квадрата со стороной 7 равна...",
        options: ["14", "28", "49", "63"],
        correctIndex: 2,
        explanation: "S = a² = 7² = 49.",
      },
      {
        id: "t-pf-2",
        text: "Треугольник: основание 10, высота 6. Площадь равна...",
        options: ["16", "30", "60", "120"],
        correctIndex: 1,
        explanation: "S = ½·10·6 = 30.",
      },
      {
        id: "t-pf-3",
        text: "Площадь круга радиуса 2 равна (π ≈ 3,14)...",
        options: ["6,28", "12,56", "12,4", "25,12"],
        correctIndex: 1,
        explanation: "S = πr² = 3,14·4 = 12,56.",
      },
    ],
  },
  {
    id: "test-zakony-nyutona",
    subjectId: "physics",
    topicId: "zakony-nyutona",
    title: "Законы Ньютона — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-zn-1",
        text: "Тело массой 4 кг, сила 20 Н. Ускорение равно...",
        options: ["4 м/с²", "5 м/с²", "16 м/с²", "80 м/с²"],
        correctIndex: 1,
        explanation: "a = F / m = 20 / 4 = 5 м/с².",
      },
      {
        id: "t-zn-2",
        text: "Третий закон Ньютона гласит, что силы действия и противодействия...",
        options: [
          "равны и сонаправлены",
          "равны и противоположно направлены",
          "не связаны",
          "всегда равны нулю",
        ],
        correctIndex: 1,
        explanation: "Силы равны по модулю и противоположны по направлению.",
      },
      {
        id: "t-zn-3",
        text: "Импульс тела p вычисляется как...",
        options: ["m·a", "m·v", "F·t", "½mv²"],
        correctIndex: 1,
        explanation: "Импульс p = m·v.",
      },
    ],
  },
  {
    id: "test-elektricheskij-tok",
    subjectId: "physics",
    topicId: "elektricheskij-tok",
    title: "Электрический ток — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-et-1",
        text: "U = 24 В, R = 6 Ом. Сила тока равна...",
        options: ["2 А", "4 А", "18 А", "144 А"],
        correctIndex: 1,
        explanation: "I = U / R = 24 / 6 = 4 А.",
      },
      {
        id: "t-et-2",
        text: "Мощность тока вычисляется как...",
        options: ["P = U·I", "P = U / I", "P = I / U", "P = U + I"],
        correctIndex: 0,
        explanation: "Мощность P = U·I (также P = I²R).",
      },
      {
        id: "t-et-3",
        text: "При последовательном соединении сопротивления...",
        options: ["складываются", "делятся", "перемножаются", "не меняются"],
        correctIndex: 0,
        explanation: "При последовательном соединении R = R₁ + R₂ + ...",
      },
    ],
  },
  {
    id: "test-periodicheskij-zakon",
    subjectId: "chemistry",
    topicId: "periodicheskij-zakon",
    title: "Периодический закон — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-pz-1",
        text: "В каком году открыт периодический закон?",
        options: ["1789", "1869", "1905", "1932"],
        correctIndex: 1,
        explanation: "Менделеев сформулировал закон в 1869 году.",
      },
      {
        id: "t-pz-2",
        text: "Номер группы (для главных подгрупп) показывает число...",
        options: [
          "нейтронов",
          "валентных электронов",
          "электронных слоёв",
          "изотопов",
        ],
        correctIndex: 1,
        explanation: "Номер группы для элементов главных подгрупп равен числу валентных электронов.",
      },
      {
        id: "t-pz-3",
        text: "Сколько протонов у кислорода (порядковый номер 8)?",
        options: ["6", "7", "8", "16"],
        correctIndex: 2,
        explanation: "Порядковый номер равен числу протонов: 8.",
      },
    ],
  },
  {
    id: "test-drevnij-mir",
    subjectId: "history",
    topicId: "drevnij-mir",
    title: "Древний мир — полный тест",
    durationSec: 300,
    xpReward: 50,
    questions: [
      {
        id: "t-dm-1",
        text: "Какая река была колыбелью египетской цивилизации?",
        options: ["Тигр", "Евфрат", "Нил", "Инд"],
        correctIndex: 2,
        explanation: "Древний Египет возник в долине реки Нил.",
      },
      {
        id: "t-dm-2",
        text: "Свод законов вавилонского царя называется...",
        options: ["Законы Хаммурапи", "Хартия вольностей", "Кодекс Юстиниана", "Русская правда"],
        correctIndex: 0,
        explanation: "Законы Хаммурапи — один из древнейших сводов законов.",
      },
      {
        id: "t-dm-3",
        text: "Демократия зародилась в Древней(ем)...",
        options: ["Египте", "Афинах (Греция)", "Риме", "Персии"],
        correctIndex: 1,
        explanation: "Афинская демократия — первый известный пример народовластия.",
      },
    ],
  },
];

export function getTest(id: string): Test | undefined {
  return tests.find((t) => t.id === id);
}

export function getTestByTopic(topicId: string): Test | undefined {
  return tests.find((t) => t.topicId === topicId);
}

export function getUnderstandCheck(topicId: string): QuizQuestion[] {
  return understandChecks[topicId] ?? [];
}
