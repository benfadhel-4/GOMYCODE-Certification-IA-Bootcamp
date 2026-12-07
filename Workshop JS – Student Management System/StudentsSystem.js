const readline = require("readline/promises");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let students = [
  { id: 1, name: "Youssef", age: 20, grade: 14.5, city: "Tunis" },
  { id: 2, name: "Med", age: 21, grade: 16.0, city: "Nabeul" },
  { id: 3, name: "Ali", age: 20, grade: 9.0, city: "Sousse" },
];

function displayStudents() {
  if (students.length === 0) {
    console.log("Aucun étudiant dans la liste.");
    return;
  }
  console.log("*** Liste des étudiants ***");
  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    console.log(
      `ID: ${s.id} | Nom: ${s.name} | Âge: ${s.age} | Note: ${s.grade} | Ville: ${s.city}`,
    );
  }
}

displayStudents();

async function addStudent() {
  const name = await rl.question("Nom de l'étudiant :");
  const age = Number(await rl.question("Âge de l'étudiant :"));
  const grade = Number(await rl.question("Moyenne de l'étudiant :"));
  const city = await rl.question("Ville de l'étudiant :");

  if (!name || !city || Number.isNaN(age) || Number.isNaN(grade)) {
    console.log("Données invalides !");
    return;
  }
  const newId = students.length > 0 ? students[students.length - 1].id + 1 : 1;
  //Ternary Operato
  //   const newId;
  // if (students.length > 0) {
  //   newId = students[students.length - 1].id + 1;
  // } else {
  //   newId = 1;
  // }

  const newStudent = {
    id: newId,
    name: name.trim(),
    age: age,
    grade: grade,
    city: city.trim(),
  };

  students.push(newStudent);
  console.log("Étudiant ajouté avec succès :", newStudent);
  console.log("Liste mise à jour :", students);
}

async function searchStudent() {
  const searchedName = await rl.question("Entrez le nom de l'étudiant :");

  if (!searchedName || searchedName.trim() === "") {
    console.log("Veuillez saisir un nom .");
    return;
  }

  const query = searchedName.trim().toLowerCase();
  const foundStudents = [];

  for (let i = 0; i < students.length; i++) {
    if (students[i].name.toLowerCase().includes(query)) {
      foundStudents.push(students[i]);
    }
  }

  if (foundStudents.length === 0) {
    console.log(`Aucun étudiant trouvé avec le nom "${searchedName}".`);
  } else {
    console.log(`Étudiant(s) trouvé(s) pour "${searchedName}" :`);
    for (let i = 0; i < foundStudents.length; i++) {
      const s = foundStudents[i];
      console.log(
        `ID: ${s.id} | Nom: ${s.name} | Âge: ${s.age} | Note: ${s.grade} | Ville: ${s.city}`,
      );
    }
  }
}

function calculateAverage() {
  if (students.length === 0) {
    console.log("Aucun étudiant dans la liste");
    return 0;
  }

  let sum = 0;

  for (let i = 0; i < students.length; i++) {
    sum += students[i].grade;
  }

  const average = sum / students.length;
  console.log(`Moyenne générale de la classe : ${average.toFixed(2)} / 20`);
  return average;
}

function displayAdmittedStudents() {
  if (students.length === 0) {
    console.log("Aucun étudiant dans la liste.");
    return;
  }

  let admittedCount = 0;

  console.log("--- Liste des étudiants admis---");

  for (let i = 0; i < students.length; i++) {
    const s = students[i];

    if (s.grade >= 10) {
      admittedCount++;
      console.log(
        `ID: ${s.id} | Nom: ${s.name} | Âge: ${s.age} | Note: ${s.grade} | Ville: ${s.city}`,
      );
    }
  }

  if (admittedCount === 0) {
    console.log("Aucun étudiant admis.");
  } else {
    console.log(`Total des étudiants admis : ${admittedCount}`);
  }
}

async function deleteStudent() {
  if (students.length === 0) {
    console.log("Aucun étudiant dans la liste.");
    return;
  }

  const input = await rl.question("Entrez l'ID de l'étudiant à supprimer :");
  const idToDelete = Number(input);

  if (!input || Number.isNaN(idToDelete)) {
    console.log("ID invalide.");
    return;
  }

  let foundIndex = -1;

  for (let i = 0; i < students.length; i++) {
    if (students[i].id === idToDelete) {
      foundIndex = i;
      break;
    }
  }

  if (foundIndex === -1) {
    console.log(`Aucun étudiant trouvé avec l'ID ${idToDelete}.`);
    return;
  }

  const deletedStudent = students[foundIndex];
  students.splice(foundIndex, 1);

  console.log(
    `Étudiant supprimé : ${deletedStudent.name} (ID: ${deletedStudent.id})`,
  );
}

async function updateStudentGrade() {
  if (students.length === 0) {
    console.log("Aucun étudiant dans la liste.");
    return;
  }

  const idInput = await rl.question("Entrez l'ID de l'étudiant à modifier :");
  const studentId = Number(idInput);

  if (!idInput || Number.isNaN(studentId)) {
    console.log("ID invalide.");
    return;
  }

  let targetStudent = -1;

  for (let i = 0; i < students.length; i++) {
    if (students[i].id === studentId) {
      targetStudent = students[i];
      break;
    }
  }

  if (targetStudent === -1) {
    console.log(`Aucun étudiant trouvé avec l'ID ${studentId}.`);
    return;
  }

  const gradeInput = await rl.question(
    `Nouvelle note pour ${targetStudent.name} , (note actuelle : ${targetStudent.grade}) :`,
  );
  const newGrade = Number(gradeInput);

  if (!gradeInput || Number.isNaN(newGrade) || newGrade < 0 || newGrade > 20) {
    console.log("Note invalide (doit être un nombre entre 0 et 20).");
    return;
  }

  const oldGrade = targetStudent.grade;
  targetStudent.grade = newGrade;

  console.log(
    `Note mise à jour pour ${targetStudent.name} : ${oldGrade} -> ${targetStudent.grade}`,
  );
}

function getTopStudent() {
  if (students.length === 0) {
    console.log("Aucun étudiant dans la liste.");
    return null;
  }

  let top = students[0];
  for (let i = 1; i < students.length; i++) {
    if (students[i].grade > top.grade) {
      top = students[i];
    }
  }

  console.log(
    `Meilleure note : ${top.name} (ID: ${top.id}) avec ${top.grade}/20.`,
  );
  return top;
}

function countAdmittedAndFailed() {
  if (students.length === 0) {
    console.log("Aucun étudiant dans la liste.");
    return null;
  }

  let admittedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < students.length; i++) {
    if (students[i].grade >= 10) {
      admittedCount++;
    } else {
      failedCount++;
    }
  }

  console.log(
    `Admis (>= 10) : ${admittedCount} | Non admis (< 10) : ${failedCount}`,
  );
  return { admittedCount, failedCount };
}

async function startMenu() {
  while (true) {
    const choiceInput = await rl.question(
      "=== Système de Gestion des Étudiants ===\n" +
        "1. Afficher tous les étudiants\n" +
        "2. Ajouter un étudiant\n" +
        "3. Rechercher un étudiant par nom\n" +
        "4. Calculer la moyenne de la classe\n" +
        "5. Afficher les étudiants admis (note >= 10)\n" +
        "6. Supprimer un étudiant par ID\n" +
        "7. Modifier la note d'un étudiant\n" +
        "8. Afficher le major de promo (meilleure note)\n" +
        "9. Afficher le nombre d'étudiants admis et non admis\n" +
        "0. Quitter\n\n" +
        "Choisissez un numéro :",
    );

    if (choiceInput === null) {
      console.log("Fermeture du menu.");
      break;
    }

    const choice = Number(choiceInput.trim());

    switch (choice) {
      case 1:
        displayStudents();
        break;
      case 2:
        await addStudent();
        break;
      case 3:
        await searchStudent();
        break;
      case 4:
        calculateAverage();
        break;
      case 5:
        displayAdmittedStudents();
        break;
      case 6:
        await deleteStudent();
        break;
      case 7:
        await updateStudentGrade();
        break;
      case 8:
        getTopStudent();
        break;
      case 9:
        countAdmittedAndFailed();
        break;
      case 0:
        console.log("Au revoir!");
        rl.close();
        return;
      default:
        console.log("Choix invalide, veuillez entrer un numéro entre 0 et 9.");
        break;
    }
  }
}

startMenu();
