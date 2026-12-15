
const questions = [
  {
    q: "Ինչո՞ւ առաջացավ էլեկտրոնային աղյուսակների ստեղծման անհրաժեշտությունը։",
    a: [
      "Նկարներ նկարելու համար",
      "Տվյալները հեշտ մուտքագրելու, հաշվարկելու և փոփոխելու համար",
      "Միայն տեքստեր գրելու համար",
      "Երաժշտություն լսելու համար"
    ],
    correct: 1
  },
  {
    q: "Ո՞րն է համարվում առաջին լայնորեն հայտնի էլեկտրոնային աղյուսակային ծրագիրը։",
    a: ["Microsoft Word", "VisiCalc", "PowerPoint", "Paint"],
    correct: 1
  },
  {
    q: "Ո՞ր թվականին է ստեղծվել VisiCalc ծրագիրը։",
    a: ["1979 թ.", "1989 թ.", "1995 թ.", "2005 թ."],
    correct: 0
  },
  {
    q: "Ո՞ր ծրագիրն է հաջորդել VisiCalc-ին և լայն տարածում ստացել 1980-ականներին։",
    a: ["Lotus 1-2-3", "Photoshop", "Google Chrome", "Scratch"],
    correct: 0
  },
  {
    q: "Microsoft Excel-ը ինչպիսի՞ ծրագիր է։",
    a: [
      "Տեքստային խմբագրիչ",
      "Էլեկտրոնային աղյուսակների ծրագիր",
      "Նկարչական ծրագիր",
      "Տեսանյութերի խմբագրիչ"
    ],
    correct: 1
  },
  {
    q: "Ի՞նչ է բջիջը էլեկտրոնային աղյուսակում։",
    a: [
      "Տողի և սյունակի հատման վայրը",
      "Միայն սյունակի անվանումը",
      "Ամբողջ աշխատանքային գիրքը",
      "Տպելու հրամանը"
    ],
    correct: 0
  },
  {
    q: "Ո՞ր ծրագրի միջոցով կարելի է առցանց համատեղ աշխատել էլեկտրոնային աղյուսակի վրա։",
    a: ["Google Sheets", "Paint", "Notepad", "Calculator"],
    correct: 0
  },
  {
    q: "Ո՞րն է էլեկտրոնային աղյուսակների հիմնական առավելություններից մեկը։",
    a: [
      "Հաշվարկները պետք է միշտ ձեռքով կատարել",
      "Տվյալների փոփոխության դեպքում հաշվարկները կարող են ինքնաշխատ թարմացվել",
      "Հնարավոր չէ պահպանել տվյալները",
      "Չի կարելի գծապատկեր ստեղծել"
    ],
    correct: 1
  },
  {
    q: "Ի՞նչ նպատակով են օգտագործվում գծապատկերները։",
    a: [
      "Տվյալներն ավելի պատկերավոր ներկայացնելու համար",
      "Ֆայլը ջնջելու համար",
      "Սյունակները թաքցնելու համար",
      "Տեքստը թարգմանելու համար"
    ],
    correct: 0
  },
  {
    q: "Ո՞րն է էլեկտրոնային աղյուսակների կիրառման օրինակ։",
    a: [
      "Ընտանեկան ծախսերի հաշվարկ",
      "Նկարի գունավորում",
      "Երաժշտության ձայնագրում",
      "Տեսանյութի նկարահանում"
    ],
    correct: 0
  }
];

const questionsContainer = document.getElementById("questionsContainer");
const practicalContainer = document.getElementById("practicalContainer");

let finished = false;
let timerInterval = null;
let remaining = 45 * 60;
let timerStarted = false;
let practicalResults = {};
let quizScore = 0;

function renderQuestions() {
  questionsContainer.innerHTML = questions.map((item, index) => `
    <article class="question">
      <h3>${index + 1}. ${item.q}</h3>
      ${item.a.map((answer, i) => `
        <label class="option">
          <input type="radio" name="q${index}" value="${i}">
          <span>${String.fromCharCode(65 + i)}. ${answer}</span>
        </label>
      `).join("")}
    </article>
  `).join("");

  questionsContainer.addEventListener("change", updateProgress);
}

function renderPracticals() {
  practicalContainer.innerHTML = `
    <article class="practical">
      <h3>1. Ճանաչիր աղյուսակային ծրագրերը</h3>
      <p>Համապատասխանեցրու ծրագիրը դրա նկարագրությանը։</p>

      <label>VisiCalc
        <select id="p1a">
          <option value="">Ընտրիր պատասխանը</option>
          <option value="first">Առաջին հայտնի էլեկտրոնային աղյուսակային ծրագիր</option>
          <option value="online">Առցանց աղյուսակային ծրագիր</option>
          <option value="modern">Ժամանակակից աղյուսակային ծրագիր</option>
        </select>
      </label>

      <label>Google Sheets
        <select id="p1b">
          <option value="">Ընտրիր պատասխանը</option>
          <option value="first">Առաջին հայտնի էլեկտրոնային աղյուսակային ծրագիր</option>
          <option value="online">Առցանց աղյուսակային ծրագիր</option>
          <option value="modern">Ժամանակակից աղյուսակային ծրագիր</option>
        </select>
      </label>

      <label>Microsoft Excel
        <select id="p1c">
          <option value="">Ընտրիր պատասխանը</option>
          <option value="first">Առաջին հայտնի էլեկտրոնային աղյուսակային ծրագիր</option>
          <option value="online">Առցանց աղյուսակային ծրագիր</option>
          <option value="modern">Ժամանակակից աղյուսակային ծրագիր</option>
        </select>
      </label>

      <button class="btn check-btn" onclick="checkPractical(1)">Ստուգել</button>
      <div id="feedback1"></div>
    </article>

    <article class="practical">
      <h3>2. Ընտրիր աղյուսակային ծրագրի հնարավորությունները</h3>
      <p>Նշիր այն գործողությունները, որոնք հնարավոր է կատարել էլեկտրոնային աղյուսակում։</p>

      <label class="option"><input type="checkbox" id="p2a"> Տվյալների մուտքագրում և պահպանում</label>
      <label class="option"><input type="checkbox" id="p2b"> Հաշվարկների կատարում բանաձևերով</label>
      <label class="option"><input type="checkbox" id="p2c"> Գծապատկերների ստեղծում</label>
      <label class="option"><input type="checkbox" id="p2d"> Համակարգչի ֆիզիկական վերանորոգում</label>
      <label class="option"><input type="checkbox" id="p2e"> Տվյալների դասավորում և ձևավորում</label>

      <button class="btn check-btn" onclick="checkPractical(2)">Ստուգել</button>
      <div id="feedback2"></div>
    </article>

    <article class="practical">
      <h3>3. Կազմիր փոքրիկ աղյուսակ</h3>
      <p>Դասարանում սովորողների նախընտրած մարզաձևերի տվյալները ներկայացված են ստորև։ Լրացրու բաց թողնված տվյալները։</p>

      <div class="grid-demo">
        <div><b>Մարզաձև</b></div>
        <div><b>Սովորողների թիվ</b></div>
        <div><b>Տոկոս</b></div>
        <div>Ֆուտբոլ</div>
        <div>10</div>
        <div>50%</div>
        <div>Շախմատ</div>
        <div><input id="p3a" type="number" placeholder="?"></div>
        <div>25%</div>
        <div>Բասկետբոլ</div>
        <div>5</div>
        <div><input id="p3b" type="number" placeholder="?"></div>
      </div>

      <p>Ընդամենը սովորողների թիվը՝ <b>20</b>։</p>
      <button class="btn check-btn" onclick="checkPractical(3)">Ստուգել</button>
      <div id="feedback3"></div>
    </article>

    <article class="practical">
      <h3>4. Տվյալների պատկերավոր ներկայացում</h3>
      <p>Ընտրիր՝ որ գծապատկերն է առավել հարմար յուրաքանչյուր իրավիճակի համար։</p>

      <label>Տարվա ընթացքում ամիսների վաճառքի փոփոխությունը
        <select id="p4a">
          <option value="">Ընտրիր</option>
          <option value="line">Գծային գծապատկեր</option>
          <option value="pie">Շրջանաձև գծապատկեր</option>
          <option value="column">Սյունակային գծապատկեր</option>
        </select>
      </label>

      <label>Դասարանի սովորողների նախընտրած մարզաձևերի բաժանումը
        <select id="p4b">
          <option value="">Ընտրիր</option>
          <option value="line">Գծային գծապատկեր</option>
          <option value="pie">Շրջանաձև գծապատկեր</option>
          <option value="column">Սյունակային գծապատկեր</option>
        </select>
      </label>

      <label>Տարբեր ապրանքների վաճառքի քանակների համեմատությունը
        <select id="p4c">
          <option value="">Ընտրիր</option>
          <option value="line">Գծային գծապատկեր</option>
          <option value="pie">Շրջանաձև գծապատկեր</option>
          <option value="column">Սյունակային գծապատկեր</option>
        </select>
      </label>

      <button class="btn check-btn" onclick="checkPractical(4)">Ստուգել</button>
      <div id="feedback4"></div>
    </article>

    <article class="practical">
      <h3>5. Իրական կյանքի տվյալների մշակում</h3>
      <p>Դասարանը մեկ շաբաթվա ընթացքում հավաքել է թղթի վերամշակման համար նախատեսված թուղթ։</p>

      <div class="grid-demo">
        <div><b>Օր</b></div>
        <div><b>Քանակ (կգ)</b></div>
        <div></div>
        <div>Երկուշաբթի</div>
        <div>12</div>
        <div></div>
        <div>Երեքշաբթի</div>
        <div>8</div>
        <div></div>
        <div>Չորեքշաբթի</div>
        <div>10</div>
        <div></div>
      </div>

      <div class="task-row">
        <label>Ընդհանուր քանակը (կգ)
          <input type="number" id="p5a" placeholder="Պատասխան">
        </label>

        <label>Միջին քանակը (կգ)
          <input type="number" id="p5b" placeholder="Պատասխան">
        </label>

        <label>Ընտրիր գումարի բանաձևը
          <select id="p5c">
            <option value="">Ընտրիր</option>
            <option value="=SUM(B2:B4)">=SUM(B2:B4)</option>
            <option value="=AVERAGE(B2:B4)">=AVERAGE(B2:B4)</option>
            <option value="=MAX(B2:B4)">=MAX(B2:B4)</option>
          </select>
        </label>
      </div>

      <button class="btn check-btn" onclick="checkPractical(5)">Ստուգել</button>
      <div id="feedback5"></div>
    </article>
  `;
}

function updateProgress() {
  const count = document.querySelectorAll('input[type="radio"]:checked').length;
  document.getElementById("progress").textContent = `${count} / 10`;
}

function showFeedback(id, isCorrect, message) {
  const el = document.getElementById(`feedback${id}`);
  el.className = `feedback ${isCorrect ? "good" : "bad"}`;
  el.textContent = message;
}

function checkPractical(id) {
  if (finished) return;

  let correct = false;

  if (id === 1) {
    correct =
      document.getElementById("p1a").value === "first" &&
      document.getElementById("p1b").value === "online" &&
      document.getElementById("p1c").value === "modern";
  }

  if (id === 2) {
    correct =
      document.getElementById("p2a").checked &&
      document.getElementById("p2b").checked &&
      document.getElementById("p2c").checked &&
      !document.getElementById("p2d").checked &&
      document.getElementById("p2e").checked;
  }

  if (id === 3) {
    correct =
      Number(document.getElementById("p3a").value) === 5 &&
      Number(document.getElementById("p3b").value) === 25;
  }

  if (id === 4) {
    correct =
      document.getElementById("p4a").value === "line" &&
      document.getElementById("p4b").value === "pie" &&
      document.getElementById("p4c").value === "column";
  }

  if (id === 5) {
    correct =
      Number(document.getElementById("p5a").value) === 30 &&
      Number(document.getElementById("p5b").value) === 10 &&
      document.getElementById("p5c").value === "=SUM(B2:B4)";
  }

  practicalResults[id] = correct;

  showFeedback(
    id,
    correct,
    correct ? "Ճիշտ է։ Ապրե՛ս։" : "Դեռ ճիշտ չէ։ Կրկին մտածիր և փորձիր։"
  );
}

function startTimer() {
  if (timerStarted || finished) return;

  timerStarted = true;

  timerInterval = setInterval(() => {
    remaining--;

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    document.getElementById("timer").textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (remaining <= 0) {
      clearInterval(timerInterval);
      finishQuiz();
    }
  }, 1000);
}

function finishQuiz() {
  if (finished) return;

  finished = true;
  clearInterval(timerInterval);

  quizScore = 0;

  questions.forEach((question, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);

    if (selected && Number(selected.value) === question.correct) {
      quizScore++;
    }
  });

  const practicalScore = Object.values(practicalResults).filter(Boolean).length;
  const answered = document.querySelectorAll('input[type="radio"]:checked').length;

  document.getElementById("result").innerHTML = `
    <div class="result-box">
      <h3>Աշխատանքի արդյունքները</h3>
      <p>Թեստային հարցեր՝ <b>${quizScore} / 10 միավոր</b></p>
      <p>Պատասխանված թեստային հարցեր՝ ${answered} / 10</p>
      <p>Գործնական առաջադրանքներ՝ <b>${practicalScore} / 5 ճիշտ կատարված</b></p>
      <p>Շարունակիր զարգացնել գիտելիքներդ։</p>
    </div>
  `;

  document.getElementById("finishBtn").disabled = true;
}

function getSelectedAnswer(index) {
  const selected = document.querySelector(`input[name="q${index}"]:checked`);

  return selected
    ? questions[index].a[Number(selected.value)]
    : "Պատասխան չի ընտրվել";
}

function getPracticalAnswer(id) {
  const answers = {
    1: "VisiCalc՝ առաջին հայտնի էլեկտրոնային աղյուսակային ծրագիր, Google Sheets՝ առցանց աղյուսակային ծրագիր, Microsoft Excel՝ ժամանակակից աղյուսակային ծրագիր։",
    2: "Ճիշտ են՝ տվյալների մուտքագրում և պահպանում, բանաձևերով հաշվարկներ, գծապատկերների ստեղծում, տվյալների դասավորում և ձևավորում։",
    3: "Շախմատ՝ 5 սովորող, բասկետբոլ՝ 25%։",
    4: "Ամիսների փոփոխություն՝ գծային, մարզաձևերի բաժանում՝ շրջանաձև, ապրանքների համեմատություն՝ սյունակային գծապատկեր։",
    5: "Ընդհանուր՝ 30 կգ, միջին՝ 10 կգ, բանաձև՝ =SUM(B2:B4)"
  };

  return answers[id];
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function printFullWork() {
  if (!finished) {
    alert("Նախ սեղմիր «Ավարտել և գնահատվել» կոճակը, ապա տպիր աշխատանքը։");
    return;
  }

  const name = document.getElementById("studentName").value || "Չի լրացվել";
  const studentClass = document.getElementById("studentClass").value || "Չի լրացվել";
  const date = document.getElementById("studentDate").value || "Չի լրացվել";

  const practicalScore = Object.values(practicalResults).filter(Boolean).length;

  let html = `
    <h1>Ամփոփիչ աշխատանք</h1>
    <h2>6-րդ դասարան | Թեմա 4․ Էլեկտրոնային աղյուսակներ</h2>

    <div class="info">
      <p><b>Սովորող՝</b> ${escapeHtml(name)}</p>
      <p><b>Դասարան՝</b> ${escapeHtml(studentClass)}</p>
      <p><b>Ամսաթիվ՝</b> ${escapeHtml(date)}</p>
    </div>

    <h2>ՄԱՍ 1. ԹԵՍՏԱՅԻՆ ԱՌԱՋԱԴՐԱՆՔՆԵՐ</h2>
  `;

  questions.forEach((q, i) => {
    html += `
      <section class="item">
        <h3>${i + 1}. ${q.q}</h3>
        <ul>
          ${q.a.map((a, j) => `
            <li>
              ${String.fromCharCode(65 + j)}. ${a}
              ${j === q.correct ? "— ՃԻՇՏ ՊԱՏԱՍԽԱՆ" : ""}
            </li>
          `).join("")}
        </ul>
        <p><b>Սովորողի պատասխանը՝</b> ${escapeHtml(getSelectedAnswer(i))}</p>
      </section>
    `;
  });

  html += `
    <h2>ՄԱՍ 2. ԳՈՐԾՆԱԿԱՆ ԱՌԱՋԱԴՐԱՆՔՆԵՐ</h2>
  `;

  [1, 2, 3, 4, 5].forEach(id => {
    html += `
      <section class="item">
        <h3>Գործնական առաջադրանք ${id}</h3>
        <p><b>Սովորողի պատասխանների ստուգում՝</b>
          ${
            practicalResults[id] === true ? "Ճիշտ է" :
            practicalResults[id] === false ? "Սխալ է" : "Չի ստուգվել"
          }
        </p>
        <p><b>Ճիշտ պատասխան՝</b> ${getPracticalAnswer(id)}</p>
      </section>
    `;
  });

  html += `
    <hr>

    <h2>ՄԱՍ 3. ՎԵՐՋՆԱԿԱՆ ԱՐԴՅՈՒՆՔ</h2>

    <p><b>Թեստային միավոր՝</b> ${quizScore} / 10</p>

    <p><b>Գործնական առաջադրանքներ՝</b> ${practicalScore} / 5</p>

    <p><b>Ընդհանուր առավելագույն միավոր՝</b> 10 թեստային միավոր</p>

    <br>

    <p>Ուսուցչի նշումներ՝ __________________________________</p>

    <br>

    <p>Ուսուցչի ստորագրություն՝ ____________________________</p>
  `;

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Տպելու պատուհանը արգելափակված է։ Թույլատրի՛ր pop-up պատուհանները և կրկին փորձիր։");
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="hy">
    <head>
      <meta charset="UTF-8">
      <title>Ամփոփիչ աշխատանք</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          color: #222;
          line-height: 1.55;
          padding: 25px;
        }

        h1, h2 {
          text-align: center;
        }

        .info {
          border: 1px solid #aaa;
          padding: 12px;
          margin: 20px 0;
        }

        .item {
          border: 1px solid #bbb;
          padding: 12px;
          margin: 12px 0;
          break-inside: avoid;
        }

        li {
          margin: 5px 0;
        }

        hr {
          margin-top: 25px;
          margin-bottom: 25px;
        }

        @media print {
          body {
            padding: 0;
          }
        }
      </style>
    </head>
    <body>
      ${html}
    </body>
    </html>
  `);

  printWindow.document.close();

  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };
}

document.getElementById("startBtn").addEventListener("click", startTimer);
document.getElementById("finishBtn").addEventListener("click", finishQuiz);
document.getElementById("printBtn").addEventListener("click", printFullWork);

renderQuestions();
renderPracticals();
