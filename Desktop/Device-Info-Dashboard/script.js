let map;
let marker;

function updateClock(){
    document.getElementById("clock").innerHTML =
        new Date().toLocaleString();
}

setInterval(updateClock,1000);

// Live Clock
function updateClock() {
    document.getElementById("clock").innerHTML =
        new Date().toLocaleString();
}

setInterval(updateClock, 1000);
updateClock();


// Device + Network Information
async function getDeviceInfo() {

    // Device Information
    document.getElementById("deviceCard").innerHTML = `
        Browser: ${navigator.userAgent}<br>
        Platform: ${navigator.platform}<br>
        Language: ${navigator.language}<br>
        CPU Cores: ${navigator.hardwareConcurrency}<br>
        Resolution: ${screen.width} × ${screen.height}
    `;

    // Network Information
    try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();

        document.getElementById("networkCard").innerHTML = `
            Public IP: ${data.ip}<br>
            ISP: ${data.org}<br>
            Country: ${data.country_name}<br>
            Region: ${data.region}<br>
            City: ${data.city}
        `;

    } catch (error) {
        document.getElementById("networkCard").innerHTML =
            "Unable to retrieve network information.";
    }
}


// GPS Location
function getLocation() {

    navigator.geolocation.getCurrentPosition(function(position) {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        document.getElementById("gpsCard").innerHTML = `
            Latitude: ${lat}<br>
            Longitude: ${lon}
        `;

        // Your existing map code goes here
    });

}

function getLocation(){

    navigator.geolocation.getCurrentPosition(function(position){

        const lat=position.coords.latitude;
        const lon=position.coords.longitude;

        document.getElementById("gpsCard").innerHTML=`
        Latitude: ${lat}<br>
        Longitude: ${lon}
        `;

        if(!map){

            map=L.map('map').setView([lat,lon],13);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
                attribution:'© OpenStreetMap'
            }).addTo(map);

            marker=L.marker([lat,lon]).addTo(map);

        }else{

            map.setView([lat,lon],13);

            marker.setLatLng([lat,lon]);

        }

    });
}

async function sendToServer(data) {
    try {
        const response = await fetch("http://localhost:3000/device", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        console.log(result);
    } catch (err) {
        console.error(err);
    }
}

async function scanDevice() {

    const device = {
        browser: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        cores: navigator.hardwareConcurrency,
        memory: navigator.deviceMemory || "Unknown",
        resolution: `${screen.width} x ${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };

    fetch("https://device-info-backend.onrender.com/device", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(deviceData),
});

    const data = await response.json();

    console.log(data);

    document.getElementById("deviceCard").innerHTML = `
        <h2>Device Information</h2>
        <p><b>Browser:</b> ${device.browser}</p>
        <p><b>Platform:</b> ${device.platform}</p>
        <p><b>Language:</b> ${device.language}</p>
        <p><b>CPU:</b> ${device.cores}</p>
        <p><b>Memory:</b> ${device.memory} GB</p>
    `;
}