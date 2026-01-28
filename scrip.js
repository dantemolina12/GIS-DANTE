var map = L.map('map').setView([8.228, 124.2452], 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
let zones =[
    {
        name: "Zone 1",
        lat: 8.22831913061723,
        lon: 124.25506325973873,
        color: 'yellow',
        radius: 150

    },
    {
        name: "Zone 2",
        lat: 8.23744916064661,
        lon:  124.25287836729264,
        color: 'green',
        radius: 150
    },  
      

]
let locations = [
    {
        name: "bubuyog",
        lat: 8.239010855182963,
        lon: 124.24365326533652
},
  {
        name: "iligan porting",
        lat: 8.233064369826323,
        lon: 124.23312329757546
},
 {
        name: "my cheradels",
        lat: 8.23255380883918,
        lon: 124.24526158894267
},
{
        name: "CHURCH",
        lat: 8.229910894383856,
        lon: 124.23922278898749
},
{
        name: "GAISANO",
        lat: 8.23117228757377,
        lon: 124.24304635076818
},
];
locations.forEach(function(location) {
    L.marker([location.lat, location.lon]).addTo(map)
        .bindPopup(location.name)
        .openPopup();
}); 
zones.forEach(function(zone) {
    L.circle([zone.lat, zone.lon], {
        color: zone.color,radius: zone.radius,
        fillColor: zone.color,
        fillOpacity: 0.5,
    }).addTo(map).bindPopup(zone.name);});