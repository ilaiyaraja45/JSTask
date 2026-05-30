const tableBody = document.querySelector("#table");
const searchInput = document.getElementById("search");
const regionFilter = document.getElementById("regionFilter");
//console.log(tableBody);
let countries = [];
async function getCountries() {
  try {
    const res = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,region");
    const data = await res.json();
    //console.log(data.length);
    countries = data;
    displayTable(data); 
  } catch (error) {
    console.log("Error:", error);
  }
}
getCountries();

function displayTable(data) {
  tableBody.innerHTML ="";
  data.forEach((x,index) => {
    //console.log(x);
    const name = x.name.common;
    //console.log(name);
    const capital = x.capital?.[0];
    let currency = "N/A";
    if (x.currencies) {
      currency = Object.values(x.currencies)[0].name;
    }
    //console.log(currency);
    const flag = x.flags.png;
    const row = document.createElement("tr");
    row.innerHTML=`
    <td>${index+1}</td>
    <td>${name}</td>
    <td>${capital}</td>
    <td><img src="${flag}"></td>
    <td>${currency}</td>
    <td>
    <button class="region-btn">${x.region}</button> 
    </td>
   `;

   const regionCell = row.querySelector(".region-btn");
   regionCell.addEventListener("click", () => {
      showPopup(x);
    });
    tableBody.appendChild(row);
  });
}

function showPopup(x) {
  let currency = "N/A";
  if (x.currencies) {
    currency = Object.values(x.currencies)[0].name;
  }
  const popup = document.createElement("div");
  popup.classList.add("popup");
  popup.innerHTML = `
    <div class="popup-content">
      <span class="close-btn"> &times;</span>
      <h2>${x.name.common}</h2>
      <img src="${x.flags.png}" width="150">
      <p><b>Capital:</b> ${x.capital?.[0] || "N/A"}</p>
      <p><b>Currency:</b> ${currency}</p>
      <p><b>Region:</b> ${x.region}</p>
    </div>
  `;
  document.body.appendChild(popup);
  document.body.classList.add("blur-bg");
  popup.querySelector(".close-btn").addEventListener("click", () => {
    popup.remove();
    document.body.classList.remove("blur-bg");
  });
}

function applyFilters() {
  const searchValue = searchInput.value.trim().toLowerCase();
  //console.log(searchValue);
  const selectedRegion = regionFilter.value;
  //console.log(selectedRegion);
  const filtered = countries.filter(x => {
    const names = x.name.common.toLowerCase();
    //console.log(names);
    const nameMatch = names.includes(searchValue);
    //console.log(nameMatch);
    const regionMatch =(selectedRegion === "all" ||
      x.region === selectedRegion);
      //console.log(regionMatch);
    return nameMatch && regionMatch;
  });
  displayTable(filtered);
}

searchInput.addEventListener("input", ()=> {
  const cleanValue=searchInput.value.replace(/[^a-zA-Z\s]/g,"");
   //console.log(cleanValue);
  searchInput.value=cleanValue;
  applyFilters();
});
regionFilter.addEventListener("change",applyFilters);


