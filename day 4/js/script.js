let MyCities = [
  "faisalabad",
  "Lahore",
  "Multan",
  "Karachi",
  "Islamabad",
  "Peshawar",
];
// console.log("Mycities=>",MyCities)
// // console.log("city1",MyCities[0])
// // console.log("city1",MyCities[6])
// MyCities[6]= "toba"
// console.log("Mycities=>",MyCities)
// MyCities[50]= "Gojra"
// console.log("Mycities=>",MyCities)
// console.log('MyCities :>> ', MyCities);
// let mycity = MyCities.slice()
// console.log('mycity :>> ', mycity);
// mycity.pop()
// console.log('mycity :>> ', mycity);
// mycity.push("Peshawar1")
// console.log('mycity :>> ', mycity);
// mycity.shift()
// console.log('mycity :>> ', mycity);
// mycity.unshift("Faisalabad1")
// console.log('mycity :>> ', mycity);
// let slicedcity = mycity.slice(2,4)
// console.log('slicedcity :>> ', slicedcity);
// let slicedcity = mycity.slice(2)
// console.log('slicedcity :>> ', slicedcity);
//  mycity.splice(1,0)
// console.log('mycity :>> ', mycity);
  // mycity.splice(1,2,"Lahore1,Multan1")
  // console.log('mycity :>> ', mycity);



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



//alert
function Simple_alert() {
  alert("Good Morning");
}
// function Simple_alert_me(){
//     alert("tayyab abdul hannan")
// }



//Print My Name
function printMyName() {
  let MyName = document.getElementById("Input_text").value;

  if (MyName.trim() === "") {
    showToast("Please enter your name first", "red");
    return;
  }showToast("Hello " + MyName, "green");
  //   Toastify({
  //     text: "Please enter your name first",
  //     duration: 3000,
  //     gravity: "bottom",
  //     position: "left",
  //    style: {
  //   background: "linear-gradient(to right, #00b09b, #96c93d)",
  // },
  //   }).showToast();

  //   return; // stop function here
  // }

  // // If name is entered
  // console.log("Name is:", MyName);
  // document.getElementById("output").innerHTML=MyName;

  // Toastify({
  //   text: "Hello " + MyName,
  //   duration: 3000,
  //   gravity: "bottom",
  //   position: "right",
  //   style: {
  //     background: "green",
  //   },
  // }).showToast();
}




//Print All Cities Name
function PrintCitiesName() {
  document.getElementById("output").innerHTML = "";
  for (i = 0; i < MyCities.length; i++) {
    let num = i + 1;
    document.getElementById("output").innerHTML +=
      num + ") " + MyCities[i] + "<br>";
  }
}



//Add City To List
function AddCity() {
  let City = document.getElementById("Input_text").value;
  // if (!City) {
  //   alert("Please Enter City Name");
  //   return;
  // }
    if (City.trim() === "") {
       showToast("Please enter your city name first", "red");
    return;
  }
  console.log("Your added city is:", City);
  MyCities.push(City);
  document.getElementById("output").innerHTML = City;
  showToast("You have added " + City, "green");
  //   Toastify({
  //     text: "Please enter your city first",
  //     duration: 3000,
  //     gravity: "bottom",
  //     position: "left",
  //    style: {
  //   background: "linear-gradient(to right, #00b09b, #96c93d)",
  // },
  //   }).showToast();

  //   return; // stop function here
  // }

  // // If name is entered
  // console.log("Your added city is:", City);
  // MyCities.push(City);
  // document.getElementById("output").innerHTML = City;

  // Toastify({
  //   text: "You have added " + City,
  //   duration: 3000,
  //   gravity: "bottom",
  //   position: "right",
  //   style: {
  //     background: "green",
  //   },
  // }).showToast();
}



//Generate a table
function generateTable() {
  let i_number = Number(document.getElementById("Input_text").value);
  if (!i_number) {
    showToast("Please enter a number first", "red");
    return;
  }showToast("You have entered " + i_number, "green");
//     Toastify({
//       text: "Please enter your valid number first",
//       duration: 3000,
//       gravity: "bottom",
//       position: "left",
//      style: {
//     background: "linear-gradient(to right, #00b09b, #96c93d)",
//   },
// }).showToast();

//     return; // stop function here
//   }

  // If number is entered
  // for (let i=1 ; i<=10 ; i++){
  //    document.getElementById("output").innerHTML = i_number + "*" + i + "=" + i*i_number

  // }

    for (let i = 1; i <= 10; i++) {
    document.getElementById("output").innerHTML +=  i_number + "*" + i + "=" + (i * i_number) + "<br>";
  }
  //   let output = "";

  // for (let i = 1; i <= 10; i++) {
  //   output += i_number + "*" + i + "=" + (i * i_number) + "<br>";
  // }

  // document.getElementById("output").innerHTML = output;
}




//Clear Button For Output
function Clear_output() {
  document.getElementById("output").innerHTML = "";
}

//Clear Button For Input Field
function Clear_input() {
  document.getElementById("Input_text").value = "";
}