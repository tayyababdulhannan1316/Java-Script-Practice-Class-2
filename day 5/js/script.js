let originalText =
  "I Love My counrty Pakistan.<br>I like my city Fiasalabad.<br>I Love My Homeland.";
let Cities = ["Faisalabad", "Multan", "Karachi", "Islamabad", "Lahore"];

function showToast(message, color = "green") {
  Toastify({
    text: message,
    duration: 3000,
    gravity: "top",
    position: "right",
    stopOnFocus: true,
    close: true,
    style: {
      background: color,
    },
  }).showToast();
}

function Clear_Result() {
  document.getElementById("output").innerHTML = "";
}

function Clear_input_field() {
  document.getElementById("Input_text").innerHTML = "";
}

function Show_Output(html) {
  document.getElementById("output").innerHTML = html;
}

function Lowercasetext() {
  Clear_Result();

  let lowerCaseText = originalText.toLowerCase();
  document.getElementById("output").innerHTML = lowerCaseText;
}
function UppercaseText() {
  Clear_Result();

  let UpperText = originalText.toUpperCase();
  document.getElementById("output").innerHTML = UpperText;
}
function CapitalizeText() {
  Clear_Result();

  let Captilize =
    '<span style="text-transform: capitalize;">' + originalText + "</span>";
  document.getElementById("output").innerHTML = Captilize;
}
function betterFormating() {
  Clear_Result();
  let text = document.getElementById("Input_text").value;

  if (text.trim() === "") {
    showToast("Please enter your text first", "red");
    return;
  }
  showToast("your text updated ", "green");

  text = text.toLowerCase();
  document.getElementById("output").style.textTransform = "capitalize";
  document.getElementById("output").innerHTML = text;
}
function printAllCities() {
  Clear_Result();

  for (let i = 0; i < Cities.length; i++) {
    let num = i + 1;

    document.getElementById("output").innerHTML +=
      num + ") " + Cities[i] + "<br>";
  }
}

function addCitiyInList() {
  Clear_Result();

  let city = document.getElementById("Input_text").value;
  if (city.trim() === "") {
    showToast("Please enter your city first", "red");
    return;
  }
  let cityfirstLetter = city.charAt(0).toUpperCase();
  // let cityfirstLetter=city.slice(0, 1).toUpperCase();
  let cityalltLetter = city.slice(1).toLowerCase();
  let cityWordCapitalize = cityfirstLetter + cityalltLetter;
  let isCityFound = Cities.includes(cityWordCapitalize);
  console.log("isCityFound :>> ", isCityFound);
  if (isCityFound) {
    let html =
      '<span style="color: red; font-size: 20px;">' +
      cityWordCapitalize +
      " " +
      "</span>" +
      " already in the list ";
    Show_Output(html);
    // document.getElementById("output").innerHTML= html;
    showToast("The " + cityWordCapitalize + " is already in the list", "red");
  } else {
    Cities.push(cityWordCapitalize);
    let html =
      '<span style="color: green; font-size: 20px;">' +
      cityWordCapitalize +
      " " +
      "</span>" +
      "added in the list ";
    // document.getElementById("output").innerHTML= html;
    Show_Output(html);
    showToast("The " + cityWordCapitalize + " has added in the list", "green");
  }
}

function checkCitiyInList() {
  Clear_Result();

  let city = document.getElementById("Input_text").value;
  if (city.trim() === "") {
    showToast("Please enter your city first", "red");
    return;
  }
  // let cityfirstLetter=city.charAt(0).toUpperCase();
  let cityFirstLetter = city.slice(0, 1).toUpperCase();
  let cityAlltLetter = city.slice(1).toLowerCase();
  let citywordCapitalize = cityFirstLetter + cityAlltLetter;
  let iscityFound = Cities.includes(citywordCapitalize);
  console.log("isCityFound :>> ", iscityFound);
  if (iscityFound) {
    let html =
      '<span style="color: green; font-size: 20px;">' +
      citywordCapitalize +
      " " +
      "</span>" +
      " is in the list ";
    Show_Output(html);
    showToast("The " + citywordCapitalize + " is already in the list", "red");
  } else {
    let html =
      '<span style="color: red; font-size: 20px;">' +
      citywordCapitalize +
      " " +
      "</span>" +
      "is not in the list ";
    Show_Output(html);
    Cities.push(citywordCapitalize);
    showToast("The " + citywordCapitalize + " has added in the list", "green");
  }
}

function findThisWord() {
  Clear_Result();

  let word = document.getElementById("Input_text").value;
  if (word.trim() === "") {
    showToast("Please enter your word first", "red");
    return;
  }

  word = word.toLowerCase();

  let findWord = originalText.toLowerCase().indexOf(word);
  if (findWord !== -1) {
    let html =
      'Your Word <span style="color: green;">' +
      word +
      "</span> find at index " +
      findWord;
    Show_Output(html);
    showToast("The " + word + " has found at " + findWord, "green");
  } else {
    let html =
      'Your Word <span style="color: green;">' +
      word +
      "</span>  can not find in text ";
    Show_Output(html);
    showToast("The " + word + " has not found", "yellow");
  }
}

function ReplaceThisWord() {
  // let CNIC = "33100-1171119-1";
  // let word = "-"
  // let replaceWith = "";
  // word = new RegExp (word , 'g')
  // let cnicwithoutdashes = CNIC.replace(word , replaceWith)
  // let cnicwithoutdashes = str.replaceAll("-","").replaceAll("_","").replaceAll(" ","")
  // console.log('cnicwithoutdashes :>> ', cnicwithoutdashes);

  let neworiginalstr = originalText.toLowerCase();
  // console.log('neworiginalstr :>> ', neworiginalstr);
  let str = document.getElementById("Input_text").value;
  if (str.trim() === "") {
    showToast("Please enter your word first", "red");
    return;
  }
  str_l = str.toLowerCase();
  let replacewith = prompt("Enter a word you want to replace with");
  if (replacewith.trim() === "") {
    showToast("Please enter a word to replace", "red");
    return;
  }
  console.log('before regular expression :>> ', str_l);
  str_l = new RegExp (str_l , 'g');
  console.log('after regular expression :>> ', str_l);
  replacewith = replacewith.toLowerCase();
  let replaceword = neworiginalstr.replace(str_l , replacewith);
  document.getElementById("output").innerHTML = replaceword
  showToast("Your word " + str + " replaced successfully", "green");
}
