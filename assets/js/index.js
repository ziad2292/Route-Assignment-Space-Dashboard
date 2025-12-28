const TodayInSpace = document.getElementById("today-in-space-tab");
const Launches = document.getElementById("launches-tab");
const Planets = document.getElementById("planets-tab");
const TodayInSpaceSection = document.getElementById("today-in-space");
const LaunchesSection = document.getElementById("launches");
const PlanetsSection = document.getElementById("planets");
//Today in space
const TSDate = document.getElementById("apod-date");
const TSDateInput = document.getElementById("input-date");
const TSPhoto = document.getElementById("apod-image");
const TSTitle = document.getElementById("apod-title");
const TSDateDetail = document.getElementById("apod-date-detail");
const TSImageDetails = document.getElementById("apod-explanation");
const TSImageCR = document.getElementById("apod-copyright");
const TSImageDetailsDate = document.getElementById("apod-date-info");
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
//Launches
const LGrid = document.getElementById("launches-grid");
const LFeatured = document.getElementById("launch-featured");
const LGo = document.getElementById("launch-go");
const LName = document.getElementById("launch-name");
const LProvider = document.getElementById("launch-provider");
const LConfig = document.getElementById("launch-config");
const LDaysTillLaunch = document.getElementById("days-till-launch");
const LDate = document.getElementById("launch-date");
const LTime = document.getElementById("launch-time");
const LLocation = document.getElementById("launch-location");
const LCountry = document.getElementById("launch-country");
const LDetails = document.getElementById("launch-details");
const LImage = document.getElementById("launch-image");

//Planets
const PGrid = document.getElementById("planets-grid");
const PImage = document.getElementById("planet-detail-image");
const PName = document.getElementById("planet-detail-name");
const PDescription = document.getElementById("planet-detail-description");
const PAxis = document.getElementById("planet-distance");
const PRadius = document.getElementById("planet-radius");
const PMass = document.getElementById("planet-mass");
const PDesnity = document.getElementById("planet-density");
const POrbitalPeriod = document.getElementById("planet-orbital-period");
const PRotationalPeriod = document.getElementById("planet-rotation");
const PMoons = document.getElementById("planet-moons");
const PGravity = document.getElementById("planet-gravity");
const PDiscoveredBy = document.getElementById("planet-discoverer");
const PDiscoverDate = document.getElementById("planet-discovery-date");
const PBodyType = document.getElementById("planet-body-type");
const PVolume = document.getElementById("planet-volume");
const PFacts = document.getElementById("planet-facts");
const PPerihelion = document.getElementById("planet-perihelion");
const PAphelion = document.getElementById("planet-aphelion");
const PEccentricity = document.getElementById("planet-eccentricity");
const PInclination = document.getElementById("planet-inclination");
const PTilt = document.getElementById("planet-axial-tilt");
const PTemperature = document.getElementById("planet-temp");
const PVelocity = document.getElementById("planet-escape");

function SetAisdeBar() {
  TodayInSpace.addEventListener("click", function () {
    TodayInSpaceSection.classList.remove("hidden");
    LaunchesSection.classList.add("hidden");
    PlanetsSection.classList.add("hidden");

    TodayInSpace.classList.add("bg-blue-500/10", "text-blue-400");
    TodayInSpace.classList.remove("text-slate-300", "hover:bg-slate-800");
    Launches.classList.remove("bg-blue-500/10", "text-blue-400");
    Launches.classList.add("text-slate-300", "hover:bg-slate-800");
    Planets.classList.remove("bg-blue-500/10", "text-blue-400");
    Planets.classList.add("text-slate-300", "hover:bg-slate-800");
  });

  Launches.addEventListener("click", function () {
    TodayInSpaceSection.classList.add("hidden");
    LaunchesSection.classList.remove("hidden");
    PlanetsSection.classList.add("hidden");

    TodayInSpace.classList.remove("bg-blue-500/10", "text-blue-400");
    TodayInSpace.classList.add("text-slate-300", "hover:bg-slate-800");
    Launches.classList.add("bg-blue-500/10", "text-blue-400");
    Launches.classList.remove("text-slate-300", "hover:bg-slate-800");
    Planets.classList.remove("bg-blue-500/10", "text-blue-400");
    Planets.classList.add("text-slate-300", "hover:bg-slate-800");
  });

  Planets.addEventListener("click", function () {
    TodayInSpaceSection.classList.add("hidden");
    LaunchesSection.classList.add("hidden");
    PlanetsSection.classList.remove("hidden");

    TodayInSpace.classList.remove("bg-blue-500/10", "text-blue-400");
    TodayInSpace.classList.add("text-slate-300", "hover:bg-slate-800");
    Launches.classList.remove("bg-blue-500/10", "text-blue-400");
    Launches.classList.add("text-slate-300", "hover:bg-slate-800");
    Planets.classList.add("bg-blue-500/10", "text-blue-400");
    Planets.classList.remove("text-slate-300", "hover:bg-slate-800");
  });
}

async function FetchTodayPicture() {
  const response = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=Qgasy6EXc7L5GW97jkbvZVrvHO95qGFZuSbhShgR"
  );
  const data = await response.json();
  return data;
}

async function FetchLaunches() {
  const response = await fetch(
    `https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`
  );

  const data = await response.json();
  return data;
}

async function FetchPlanets() {
  const response = await fetch(
    `https://solar-system-opendata-proxy.vercel.app/api/planets`
  );

  const data = await response.json();
  return data;
}

async function SetPlanets() {
  const data = await FetchPlanets();
  console.log(data);

  for (let i = 0; i < PGrid.children.length; i++) {
    const planetName = PGrid.children[i].getAttribute("data-planet-id");
    const planet = Array.from(data.bodies).find(
      (item) => item.englishName.toLowerCase() == planetName
    );

    PGrid.children[i].addEventListener("click", function () {
      PImage.setAttribute("src", planet.image);
      PName.innerHTML = planet.name;
      PDescription.innerHTML = planet.description;
      PAxis.innerHTML = planet.semimajorAxis + "KM";
      PRadius.innerHTML = planet.polarRadius + "KM";
      PMass.innerHTML = `${planet.mass.massValue}x10^${planet.mass.massExponent} KG`;
      PDesnity.innerHTML = planet.density + "g/cm³";
      POrbitalPeriod.innerHTML = planet.sideralOrbit + "days";
      PRotationalPeriod.innerHTML = planet.sideralRotation + "hours";
      PMoons.innerHTML = planet.moons ? planet.moons.length : 0;
      PGravity.innerHTML = planet.gravity + " m/s²";
      PDiscoveredBy.innerHTML = planet.discoveredBy
        ? planet.discoveredBy
        : "Known since antiquity";
      PDiscoverDate.innerHTML = planet.discoveredDate;
      PBodyType.innerHTML = planet.bodyType;
      PVolume.innerHTML =
        planet.vol.volValue + "x10^" + planet.vol.volExponent + " km³";
      PFacts.innerHTML = `<li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Mass: ${planet.mass.massValue}x10^${planet.mass.massExponent}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Surface Gravity: ${planet.gravity} m/s²</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Density: ${planet.density} g/cm³</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Axial Tilt: ${planet.axialTilt}°</span
                    >
                  </li>`;
      PPerihelion.innerHTML = planet.perihelion + "KM";
      PAphelion.innerHTML = planet.aphelion + "KM";
      PEccentricity.innerHTML = planet.eccentricity;
      PInclination.innerHTML = planet.inclination;
      PTilt.innerHTML = planet.axialTilt + "°";
      PTemperature.innerHTML = planet.avgTemp + "°C";
      PVelocity.innerHTML = planet.escape + "KM/S";
    });
  }
}

async function SetTodayinSpace() {
  const data = await FetchTodayPicture();

  let currentDateString = data.date.toString();
  const currentDate = currentDateString.split("-");

  TSDate.innerHTML = `Astronomy Picture of the Day - ${
    months[currentDate[1] - 1]
  }  ${currentDate[2]}, ${currentDate[0]}`;

  TSDateInput.innerHTML = `${months[currentDate[1] - 1].slice(0, 3)}  ${
    currentDate[2]
  }, ${currentDate[0]}`;

  TSPhoto.setAttribute("src", data.url);

  TSTitle.innerHTML = data.title;

  TSImageDetails.innerHTML = data.explanation;

  TSDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${
    months[currentDate[1] - 1]
  }  ${currentDate[2]}, ${currentDate[0]}`;

  TSImageCR.innerHTML = `&copy; ${data.copyright}`;

  TSImageDetailsDate.innerHTML = currentDateString;
}

async function SetLaunches() {
  const data = await FetchLaunches();
  const mainRocket = data.results[0];
  const currentDate = data.results[0].net.split("T")[0].split("-");
  const currentTime = data.results[0].net.split("T")[1].split("Z")[0];
  LGo.innerHTML = mainRocket.status.abbrev;
  LName.innerHTML = mainRocket.name;
  LProvider.innerHTML = mainRocket.launch_service_provider.name;
  LConfig.innerHTML = mainRocket.rocket.configuration.name;
  LDaysTillLaunch.innerHTML = mainRocket.name;
  LDate.innerHTML =
    months[currentDate[1] - 1].slice(0, 3) + currentDate[2] + currentDate[0];
  LTime.innerHTML = currentTime[0] + ":" + currentTime[1];
  LLocation.innerHTML = mainRocket.pad.location.name;
  LCountry.innerHTML = mainRocket.pad.location.country;
  LDetails.innerHTML = mainRocket.mission.description;
  LImage.setAttribute("src", mainRocket.image.image_url);
  console.log(mainRocket.image.image_url);

  SetLaunchCards(data);
}

function SetLaunchCards(data) {
  container = "";
  for (let i = 1; i < data.results.length; i++) {
    const currentDate = data.results[i].net.split("T")[0].split("-");
    const currentTime = data.results[i].net.split("T")[1].split("Z")[0];
    container += `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                 <img
                        id="launch-image"
                        src="${data.results[i].image.image_url}"
                        class="w-full h-full object-cover"
                        alt="Image"
                      />
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${data.results[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${data.results[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${data.results[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      months[currentDate[1] - 1].slice(0, 3) +
                      currentDate[2] +
                      currentDate[0]
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${currentTime[0]}:${
      currentTime[1]
    } UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      data.results[i].rocket.configuration.name
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${
                      data.results[i].pad.location.name
                    }</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }
  LGrid.innerHTML = container;
}

async function main() {
  await SetTodayinSpace();
  await SetLaunches();
  await SetPlanets();
  SetAisdeBar();
}
main();
