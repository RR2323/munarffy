const testData = {
    coding: {
        title: "Тест: Кодирование информации",
        questions: [
            {
                question: "Какова мощность алфавита, если один символ весит 6 бит?",
                options: ["32", "64", "128", "256"],
                correct: 1,
                explanation: "N = 2⁶ = 64"
            },
            {
                question: "Сколько бит нужно для кодирования одного пикселя в модели RGB?",
                options: ["8", "16", "24", "32"],
                correct: 2,
                explanation: "3 цвета × 8 бит = 24 бита"
            },
            {
                question: "Что такое частота дискретизации?",
                options: ["Количество бит на семпл", "Количество измерений в секунду", "Громкость звука", "Длительность записи"],
                correct: 1,
                explanation: "Частота дискретизации — количество измерений громкости за секунду"
            },
            {
                question: "Текст занимает 3 Кб, содержит 2048 символов. Сколько бит весит один символ?",
                options: ["8", "12", "16", "24"],
                correct: 1,
                explanation: "I = 3×1024×8 = 24576 бит; i = 24576/2048 = 12 бит"
            },
            {
                question: "Какая формула верна для объёма растрового изображения?",
                options: ["I = k × i", "I = V × i × t", "N = 2ⁱ", "I = ширина × высота"],
                correct: 0,
                explanation: "I = k × i, где k — количество пикселей, i — глубина цвета"
            },
            {
                question: "Изображение 256×256 пикселей, 16 цветов. Каков его объём в Кбайтах?",
                options: ["16", "32", "64", "128"],
                correct: 2,
                explanation: "16 цветов = 4 бита, k=65536, I=65536×4=262144 бит = 32768 байт = 32 Кбайт"
            },
            {
                question: "Что такое палитра в кодировании изображений?",
                options: ["Размер изображения", "Набор доступных цветов", "Количество пикселей", "Формат файла"],
                correct: 1,
                explanation: "Палитра — это набор цветов, доступных для отображения"
            },
            {
                question: "Звук записан с частотой 44.1 кГц, глубиной 16 бит, стерео, 3 минуты. Каков объём?",
                options: ["~15 МБ", "~30 МБ", "~45 МБ", "~60 МБ"],
                correct: 1,
                explanation: "I = 44100×16×180×2 = 254016000 бит ≈ 30.3 МБ"
            },
            {
                question: "В ASCII каждый символ кодируется:",
                options: ["7 битами", "8 битами", "16 битами", "32 битами"],
                correct: 0,
                explanation: "ASCII использует 7 бит для кодирования символов"
            },
            {
                question: "Формула для мощности алфавита:",
                options: ["N = 2×i", "N = i²", "N = 2ⁱ", "N = i/8"],
                correct: 2,
                explanation: "N = 2ⁱ, где i — количество бит на символ"
            }
        ]
    },
    systems: {
        title: "Тест: Системы счисления",
        questions: [
            {
                question: "Чему равно число 101101₂ в десятичной системе?",
                options: ["45", "47", "49", "53"],
                correct: 0,
                explanation: "1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 45"
            },
            {
                question: "Как перевести число из десятичной в двоичную систему?",
                options: ["Делением на 2", "Умножением на 2", "Сложением степеней двойки", "Вычитанием"],
                correct: 0,
                explanation: "Последовательным делением на 2 с записью остатков"
            },
            {
                question: "Чему равно A5₁₆ в десятичной системе?",
                options: ["155", "165", "175", "185"],
                correct: 1,
                explanation: "A=10, 10×16 + 5 = 165"
            },
            {
                question: "Как записать число 255₁₀ в шестнадцатеричной системе?",
                options: ["FE", "FF", "EF", "EE"],
                correct: 1,
                explanation: "255/16=15 (F), остаток 15 (F) → FF"
            },
            {
                question: "Сложите числа: 1011₂ + 1101₂",
                options: ["10100", "11000", "11100", "10000"],
                correct: 1,
                explanation: "1011 + 1101 = 11000₂"
            },
            {
                question: "Переведите 0,625₁₀ в двоичную систему:",
                options: ["0,101", "0,110", "0,111", "0,100"],
                correct: 0,
                explanation: "0,625×2=1,25→1; 0,25×2=0,5→0; 0,5×2=1,0→1 → 0,101₂"
            },
            {
                question: "Какая система счисления используется в компьютерах?",
                options: ["Десятичная", "Двоичная", "Восьмеричная", "Шестнадцатеричная"],
                correct: 1,
                explanation: "Компьютеры используют двоичную систему"
            },
            {
                question: "Чему равно 777₈ в десятичной системе?",
                options: ["511", "512", "513", "514"],
                correct: 0,
                explanation: "7×64 + 7×8 + 7×1 = 511"
            },
            {
                question: "Вычтите: 1101₂ - 1011₂",
                options: ["10₂", "11₂", "100₂", "101₂"],
                correct: 0,
                explanation: "1101 - 1011 = 0010 = 10₂"
            },
            {
                question: "1 байт можно представить как:",
                options: ["2 шестнадцатеричные цифры", "3 восьмеричные цифры", "8 двоичных цифр", "Все вышеперечисленное"],
                correct: 3,
                explanation: "1 байт = 8 бит = 2 шестнадцатеричные цифры = 3 восьмеричные цифры"
            },
            {
                question: "Переведите 10101100₂ в шестнадцатеричную систему:",
                options: ["AC", "BC", "AD", "BD"],
                correct: 0,
                explanation: "1010=A, 1100=C → AC"
            },
            {
                question: "Какое число следует за FFFF₁₆?",
                options: ["10000₁₆", "FFFF0₁₆", "100000₁₆", "FFFFFF₁₆"],
                correct: 0,
                explanation: "FFFF + 1 = 10000₁₆"
            }
        ]
    },
    logic: {
        title: "Тест: Логика",
        questions: [
            {
                question: "Какая операция истинна только когда оба операнда истинны?",
                options: ["Дизъюнкция", "Конъюнкция", "Импликация", "Эквивалентность"],
                correct: 1,
                explanation: "Конъюнкция (И) истинна только при A=1 и B=1"
            },
            {
                question: "Чему равно ¬(A ∧ B) по закону де Моргана?",
                options: ["¬A ∧ ¬B", "¬A ∨ ¬B", "A ∨ B", "A ∧ B"],
                correct: 1,
                explanation: "¬(A ∧ B) = ¬A ∨ ¬B"
            },
            {
                question: "Когда импликация A→B ложна?",
                options: ["A=0, B=0", "A=0, B=1", "A=1, B=0", "A=1, B=1"],
                correct: 2,
                explanation: "Импликация ложна только когда из истины следует ложь"
            },
            {
                question: "Упростите выражение: (A ∨ B) ∧ ¬A",
                options: ["A ∧ B", "¬A ∧ B", "A ∨ B", "0"],
                correct: 1,
                explanation: "(A ∨ B) ∧ ¬A = (A ∧ ¬A) ∨ (B ∧ ¬A) = 0 ∨ (B ∧ ¬A) = B ∧ ¬A"
            },
            {
                question: "Сколько строк в таблице истинности для 3 переменных?",
                options: ["4", "6", "8", "10"],
                correct: 2,
                explanation: "2³ = 8 строк"
            },
            {
                question: "Какое выражение эквивалентно A → B?",
                options: ["¬A ∨ B", "A ∨ ¬B", "¬A ∧ B", "A ∧ ¬B"],
                correct: 0,
                explanation: "A → B = ¬A ∨ B"
            },
            {
                question: "Закон исключённого третьего:",
                options: ["A ∧ ¬A = 0", "A ∨ ¬A = 1", "A ∧ A = A", "A ∨ A = A"],
                correct: 1,
                explanation: "A ∨ ¬A = 1 (либо A истинно, либо ¬A истинно)"
            },
            {
                question: "Если A=1, B=0, чему равно A ↔ B?",
                options: ["0", "1", "Не определено", "Зависит от C"],
                correct: 0,
                explanation: "Эквивалентность истинна только когда значения совпадают"
            }
        ]
    },
    final: {
        title: "🏆 Итоговый тест по всему курсу",
        questions: []
    }
};

// Создаем итоговый тест из 25 случайных вопросов
function createFinalTest() {
    const finalQuestions = [];
    
    // Берем 8 вопросов из кодирования
    const codingQuestions = [...testData.coding.questions];
    shuffleArray(codingQuestions);
    finalQuestions.push(...codingQuestions.slice(0, 8).map(q => ({...q, category: "Кодирование"})));
    
    // Берем 9 вопросов из систем счисления
    const systemsQuestions = [...testData.systems.questions];
    shuffleArray(systemsQuestions);
    finalQuestions.push(...systemsQuestions.slice(0, 9).map(q => ({...q, category: "Системы счисления"})));
    
    // Берем 8 вопросов из логики
    const logicQuestions = [...testData.logic.questions];
    shuffleArray(logicQuestions);
    finalQuestions.push(...logicQuestions.slice(0, 8).map(q => ({...q, category: "Логика"})));
    
    // Перемешиваем все вопросы
    shuffleArray(finalQuestions);
    
    testData.final.questions = finalQuestions;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

createFinalTest();

let currentTest = null;
let currentQuestion = 0;
let userAnswers = [];

function startTest(testId) {
    currentTest = testData[testId];
    currentQuestion = 0;
    userAnswers = [];
    
    document.querySelector('.test-categories').style.display = 'none';
    document.getElementById('testInterface').style.display = 'block';
    document.getElementById('resultsContainer').style.display = 'none';
    
    document.getElementById('testTitle').textContent = currentTest.title;
    loadQuestion();
}

function loadQuestion() {
    const question = currentTest.questions[currentQuestion];
    const container = document.getElementById('questionContainer');
    
    let html = `<h3>${question.question}</h3>`;
    if (question.category) {
        html += `<div class="question-category">Тема: ${question.category}</div>`;
    }
    html += '<div class="options">';
    question.options.forEach((opt, idx) => {
        const checked = userAnswers[currentQuestion] === idx ? 'checked' : '';
        html += `
            <label class="option">
                <input type="radio" name="answer" value="${idx}" ${checked} onchange="saveAnswer(${idx})">
                <span>${opt}</span>
            </label>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
    
    document.getElementById('questionCounter').textContent = `Вопрос ${currentQuestion + 1} из ${currentTest.questions.length}`;
    document.getElementById('progressBar').style.width = `${((currentQuestion + 1) / currentTest.questions.length) * 100}%`;
}

function saveAnswer(answerIdx) {
    userAnswers[currentQuestion] = answerIdx;
}

function nextQuestion() {
    if (userAnswers[currentQuestion] === undefined) {
        alert('Выберите ответ!');
        return;
    }
    
    if (currentQuestion < currentTest.questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        finishTest();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function finishTest() {
    let correct = 0;
    currentTest.questions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) correct++;
    });
    
    const score = Math.round((correct / currentTest.questions.length) * 100);
    
    document.getElementById('testInterface').style.display = 'none';
    document.getElementById('resultsContainer').style.display = 'block';
    
    document.getElementById('scoreValue').textContent = `${score}%`;
    document.getElementById('resultMessage').textContent = getResultMessage(score);
    document.getElementById('resultDetails').textContent = `Вы ответили правильно на ${correct} из ${currentTest.questions.length} вопросов.`;
}

function getResultMessage(score) {
    if (score >= 90) return 'Отличный результат! Вы отлично знаете материал!';
    if (score >= 70) return 'Хороший результат! Но есть что повторить.';
    if (score >= 50) return 'Удовлетворительно. Рекомендуем изучить материал ещё раз.';
    return 'Нужно подтянуть знания. Рекомендуем пройти учебник заново.';
}

function restartTest() {
    startTest(Object.keys(testData).find(key => testData[key] === currentTest));
}