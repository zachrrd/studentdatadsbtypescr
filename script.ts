interface StudentType {
  name: string;
  class: string;
  score: number;
}

const studentsData: StudentType[] = [
  { name: "Aditya Pratama", class: "Full Stack A", score: 87 },
  { name: "Bunga Lestari", class: "Full Stack B", score: 74 },
  { name: "Candra Wijaya", class: "Backend Core", score: 91 },
  { name: "Dina Mariana", class: "Full Stack A", score: 83 },
  { name: "Farhan Saputra", class: "Backend Core", score: 68 },
  { name: "Gita Gutawa", class: "Full Stack B", score: 96 },
  { name: "Hendra Kurniawan", class: "Full Stack A", score: 79 },
  { name: "Indah Permata", class: "Backend Core", score: 85 },
  { name: "Kevin Sanjaya", class: "Full Stack B", score: 72 },
  { name: "Larasati Putri", class: "Backend Core", score: 90 },
];

const tableBody = document.getElementById(
  "nilai-siswa",
) as HTMLTableSectionElement;
const searchInput = document.getElementById("search-input") as HTMLInputElement;
const averageContainer = document.getElementById(
  "average-score",
) as HTMLSpanElement;

function renderData(students: StudentType[]): void {
  if (students.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center;">Siswa tidak ditemukan</td></tr>`;
    averageContainer.innerText = "0";
    return;
  }

  const tableRows = students
    .map((student, index) => {
      let scoreClass = "score-green";
      if (student.score < 85 && student.score >= 75)
        scoreClass = "score-yellow";
      if (student.score < 75) scoreClass = "score-red";

      return `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${student.name}</strong></td>
                <td><span class="badge-class">${student.class}</span></td>
                <td><span class="badge-score ${scoreClass}">${student.score}</span></td>
            </tr>
        `;
    })
    .join("");

  tableBody.innerHTML = tableRows;

  const totalScore = students.reduce((sum, student) => sum + student.score, 0);
  const average = totalScore / students.length;

  averageContainer.innerText = average.toFixed(1);
}

searchInput.addEventListener("input", (event: Event) => {
  const target = event.target as HTMLInputElement;
  const keyword = target.value.toLowerCase();

  const filteredStudents = studentsData.filter((student) => {
    return student.name.toLowerCase().includes(keyword);
  });
  renderData(filteredStudents);
});
renderData(studentsData);
