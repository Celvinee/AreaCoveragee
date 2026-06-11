// =====================================
// INISIALISASI PETA
// =====================================

const map = L.map('map', {
    zoomControl: true
});

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '© OpenStreetMap'
    }
).addTo(map);


// =====================================
// DATA DISTRIK
// =====================================

const distrikMap = {

    // DISTRIK 1 (MERAH)
    "Banawa": "Distrik 1",
    "BanawaSelatan": "Distrik 1",
    "BanawaTengah": "Distrik 1",
    "PaluBarat": "Distrik 1",
    "Tatanga": "Distrik 1",
    "Ulujadi": "Distrik 1",

    // DISTRIK 2 (KUNING)
    "Dolo": "Distrik 2",
    "DoloBarat": "Distrik 2",
    "DoloSelatan": "Distrik 2",
    "Gumbasa": "Distrik 2",
    "Kulawi": "Distrik 2",
    "KulawiSelatan": "Distrik 2",
    "Marawola": "Distrik 2",
    "MarawolaBarat": "Distrik 2",
    "Tanambulava": "Distrik 2",
     "Kinovaro": "Distrik 2",

    // DISTRIK 3 (HIJAU)
    "LoreBarat": "Distrik 3",
    "LorePeore": "Distrik 3",
    "LoreSelatan": "Distrik 3",
    "LoreTengah": "Distrik 3",
    "LoreUtara": "Distrik 3",
    "Palolo": "Distrik 3",
    "PaluTimur": "Distrik 3",
    "SigiBiromaru": "Distrik 3",
    "SigiKota": "Distrik 3",
    "PaluSelatan": "Distrik 2",

    // DISTRIK 4 (BIRU)
    "Labuan": "Distrik 4",
    "Mantikulore": "Distrik 4",
    "PaluUtara": "Distrik 4",
    "Tanantovea": "Distrik 4",
    "Tawaeli": "Distrik 4"
};


// =====================================
// WARNA DISTRIK
// =====================================

function getColor(distrik){

    switch(distrik){

        case "Distrik 1":
            return "#e53935";

        case "Distrik 2":
            return "#fdd835";

        case "Distrik 3":
            return "#43a047";

        case "Distrik 4":
            return "#1e88e5";

        default:
            return "#cccccc";
    }
}


// =====================================
// LOAD GEOJSON
// =====================================

fetch("gadm41_IDN_3.json")

.then(response => response.json())

.then(data => {

    const filtered = data.features.filter(feature => {

        const nama = feature.properties.NAME_3;

        return distrikMap[nama];
    });

    const geoLayer = L.geoJSON(filtered, {

        style: function(feature){

            const nama = feature.properties.NAME_3;
            const distrik = distrikMap[nama];

            return {

                fillColor: getColor(distrik),

                weight: 2,

                color: "#000",

                fillOpacity: 0.75
            };
        },

        onEachFeature: function(feature, layer){

            const nama = feature.properties.NAME_3;

            const distrik = distrikMap[nama];

            // popup
            layer.bindPopup(`
                <b>${nama}</b><br>
                ${distrik}
            `);

            // label selalu tampil
            layer.bindTooltip(
                nama,
                {
                    permanent:true,
                    direction:"center",
                    className:"label-kecamatan"
                }
            );
        }

    }).addTo(map);


    // =====================================
    // AUTO FIT KE WILAYAH
    // =====================================

    map.fitBounds(
        geoLayer.getBounds(),
        {
            padding:[20,20]
        }
    );

    const bounds =
    geoLayer.getBounds();

    map.setMaxBounds(bounds);

    map.options.minZoom =
    map.getZoom();

});


// =====================================
// LABEL DISTRIK BESAR
// =====================================

