const questions = [
    {
        question: "Arkadaş ortamında genellikle nasılsın?",
        answers: [
            ["Sessiz ama duygusal.", "oyku"],
            ["Dinleyen ve gözlemleyen.", "can"],
            ["Neşeli ve konuşkan.", "burak"]
        ]
    },
    {
        question: "Zor bir gün geçirdiğinde ne yaparsın?",
        answers: [
            ["Sorunumu kendi içimde çözerim.", "can"],
            ["Sevdiğim insanlarla vakit geçiririm.", "burak"],
            ["Yalnız kalıp duygularımı anlamaya çalışırım.", "oyku"]
        ]
    },
    {
        question: "Bir arkadaşlıkta en çok neye önem verirsin?",
        answers: [
            ["Eğlenceye ve samimiyete.", "burak"],
            ["Duygusal bağlılığa.", "oyku"],
            ["Güvene.", "can"]
        ]
    },
    {
        question: "En belirgin özelliğin hangisi?",
        answers: [
            ["Empati kurabilmek.", "oyku"],
            ["İnsanları güldürmek.", "burak"],
            ["Güvenilir olmak.", "can"]
        ]
    },
    {
        question: "Arkadaşın üzgün olduğunda ne yaparsın?",
        answers: [
            ["Sessizce yanında olurum.", "can"],
            ["Onu dinleyip anlamaya çalışırım.", "oyku"],
            ["Onu neşelendirmeye çalışırım.", "burak"]
        ]
    }
];

const characters = {
    oyku: {
        name: "Öykü Yılmaz",
        image: "images/oyku.jpg",
        description: "Duygusal, empatik ve düşündüğünden çok daha güçlüsün. Sevdiklerinle derin bağlar kuruyorsun."
    },
    can: {
        name: "Can Demir",
        image: "images/can.jpg",
        description: "Sessiz, güvenilir ve gizemlisin. Hislerini herkese göstermesen de sevdiklerine değer veriyorsun."
    },
    burak: {
        name: "Burak Kaya",
        image: "images/burak.jpg",
        description: "Enerjik, samimi ve eğlencelisin. Bulunduğun ortama neşe katıyorsun."
    }
};

let current = 0;
let scores = { oyku: 0, can: 0, burak: 0 };
let resultNames = [];

function showQuestion() {
    const item = questions[current];

    document.getElementById("question-number").textContent =
        `Soru ${current + 1} / ${questions.length}`;

    document.getElementById("progress-fill").style.width =
        `${(current / questions.length) * 100}%`;

    document.getElementById("question").textContent = item.question;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    item.answers.forEach(([text, character]) => {
        const button = document.createElement("button");
        button.textContent = text;

        button.onclick = () => {
            scores[character]++;
            current++;

            if (current < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        };

        answers.appendChild(button);
    });
}

function showResult() {
    const highest = Math.max(...Object.values(scores));

    const winners = Object.keys(scores).filter(
        character => scores[character] === highest
    );

    document.getElementById("quiz-card").hidden = true;
    document.getElementById("result-card").hidden = false;

    resultNames = winners.map(id => characters[id].name);

    document.getElementById("result-characters").innerHTML =
        winners.map(id => {
            const character = characters[id];

            return `
                <img src="${character.image}"
                     alt="${character.name}"
                     class="character-image">
                <h3>${character.name}</h3>
                <p>${character.description}</p>
            `;
        }).join("");
}

document.getElementById("restart").onclick = () => {
    current = 0;
    scores = { oyku: 0, can: 0, burak: 0 };

    document.getElementById("result-card").hidden = true;
    document.getElementById("quiz-card").hidden = false;
    document.getElementById("share-status").textContent = "";

    showQuestion();
};

document.getElementById("share").onclick = async () => {
    const text = `Umut Işıkları karakter testinde ${resultNames.join(" ve ")} ile eşleştim! ✨`;

    try {
        if (navigator.share) {
            await navigator.share({ text });
        } else {
            await navigator.clipboard.writeText(text);
            document.getElementById("share-status").textContent =
                "Sonucun kopyalandı!";
        }
    } catch {
        document.getElementById("share-status").textContent = text;
    }
};

showQuestion();