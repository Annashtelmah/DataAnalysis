let cities = [];
let person = [];
let specializations = [];

Promise.all([
  fetch("cities.json"),
  fetch("person.json"),
  fetch("specializations.json"),
])
  .then(async ([citiesResponse, personResponse, specializationsResponse]) => {
    const citiesJson = await citiesResponse.json();
    const personJson = await personResponse.json();
    const specializationsJson = await specializationsResponse.json();
    return [citiesJson, personJson, specializationsJson];
  })
  .then((response) => {
    cities = response[0];
    person = response[1];
    specializations = response[2];
    processData();
  });

function processData() {
  function findNameById(num, array) {
    let name = array.find((item) => {
      return item.id === num;
    });
    if (name) {
      return name.name;
    } else return "Данные не найдены";
  }

  function findIdByName(str, array) {
    let num = array.find((item) => {
      return item.name.toLowerCase() === str;
    });
    if (num) {
      return num.id;
    } else return "Данные не найдены";
  }

  function hasSkill(str) {
    return (
      this.skills.findIndex((skill) => {
        return skill.name.toLowerCase() === str.toLowerCase();
      }) > -1
    );
  }

  function levelSkill(skillName) {
    let skillobj = this.skills.find((skill) => {
      return skill.name.toLowerCase() === skillName.toLowerCase();
    });
    if (skillobj) {
      return skillobj.level;
    } else return 0;
  }

  function getInfo() {
    return (
      this.personal.firstName +
      " " +
      this.personal.lastName +
      ", " +
      findNameById(this.personal.locationId, cities)
    );
  }

  let designers = person.filter((item) => {
    return (
      item.personal.specializationId ==
      findIdByName("designer", specializations)
    );
  });

  let designerSkillFigma = designers.filter((item) => {
    return hasSkill.call(item, "figma");
  });

  designerSkillFigma.forEach((elem) => {
    console.log("Дизайнер владеющий figma: " + getInfo.call(elem));
  });

  console.log(
    "Первый попавшийся разработчик, владеющий React: " +
      getInfo.call(person.find((item) => hasSkill.call(item, "react")))
  );

  function fullage(day, month, year) {
    return new Date(year + 18, month - 1, day) <= new Date();
  }

  if (
    person.every((item) => {
      let dataParts = item.personal.birthday.split(".");
      return fullage(+dataParts[0], +dataParts[1], +dataParts[2]);
    })
  ) {
    console.log("Все пользователи старше 18 лет");
  } else {
    console.log("Есть пользователи младше 18 лет");
  }

  let backend = person.filter((item) => {
    return (
      item.personal.specializationId == findIdByName("backend", specializations)
    );
  });

  let backendFullDay = backend.filter((item) => {
    let typeEmployment = item.request.find(
      (el) => el.name.toLowerCase() == "тип занятости"
    );
    return typeEmployment.value.toLowerCase() == "полная";
  });

  let backendFullDayMoscow = backendFullDay.filter((item) => {
    return item.personal.locationId == findIdByName("москва", cities);
  });

  let backendFullDayMoscowSort = backendFullDayMoscow.sort((a, b) => {
    return salary.call(a) - salary.call(b);
  });

  function salary() {
    let salaryobj = this.request.find((item) => {
      return item.name.toLowerCase() === "зарплата";
    });
    return salaryobj.value;
  }

  console.log(
    "Backend-разработчики из Москвы, которые ищут работу на полный день: "
  );
  backendFullDayMoscowSort.forEach((el) => console.log(getInfo.call(el)));

  let designerPhotoshopAndFigma = designers.filter((item) => {
    return (
      hasSkill.call(item, "figma") &&
      hasSkill.call(item, "photoshop") &&
      levelSkill.call(item, "figma") >= 6 &&
      levelSkill.call(item, "photoshop") >= 6
    );
  });

  console.log(
    "Дизайнеры, которые владеют Photoshop и Figma одновременно на уровне не ниже 6 баллов: "
  );
  designerPhotoshopAndFigma.forEach((el) => console.log(getInfo.call(el)));

  console.log("Команда для разработки проекта: ");

  let bestDesignerFigma = designerSkillFigma.sort((a, b) => {
    return levelSkill.call(b, "figma") - levelSkill.call(a, "figma");
  })[0];

  console.log("Лучший дизайнер Figma: " + getInfo.call(bestDesignerFigma));

  let frontend = person.filter((item) => {
    return (
      item.personal.specializationId ==
      findIdByName("frontend", specializations)
    );
  });

  let bestFrontendAngular = frontend.sort((a, b) => {
    return levelSkill.call(b, "angular") - levelSkill.call(a, "angular");
  })[0];

  console.log(
    "Лучший frontend разработчик на Angular: " +
      getInfo.call(bestFrontendAngular)
  );

  let bestBackenddGo = backend.sort((a, b) => {
    return levelSkill.call(b, "go") - levelSkill.call(a, "go");
  })[0];

  console.log(
    "Лучший backend разработчик на Go: " + getInfo.call(bestBackenddGo)
  );
}
