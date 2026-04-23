var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_AgrarianLand_1 = new ol.format.GeoJSON();
var features_AgrarianLand_1 = format_AgrarianLand_1.readFeatures(json_AgrarianLand_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AgrarianLand_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AgrarianLand_1.addFeatures(features_AgrarianLand_1);
var lyr_AgrarianLand_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AgrarianLand_1, 
                style: style_AgrarianLand_1,
                popuplayertitle: 'Agrarian Land',
                interactive: true,
                title: '<img src="styles/legend/AgrarianLand_1.png" /> Agrarian Land'
            });
var format_PublicParcels_2 = new ol.format.GeoJSON();
var features_PublicParcels_2 = format_PublicParcels_2.readFeatures(json_PublicParcels_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PublicParcels_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PublicParcels_2.addFeatures(features_PublicParcels_2);
var lyr_PublicParcels_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PublicParcels_2, 
                style: style_PublicParcels_2,
                popuplayertitle: 'Public Parcels',
                interactive: true,
                title: '<img src="styles/legend/PublicParcels_2.png" /> Public Parcels'
            });
var format_WaMunicipalExistingRoads_3 = new ol.format.GeoJSON();
var features_WaMunicipalExistingRoads_3 = format_WaMunicipalExistingRoads_3.readFeatures(json_WaMunicipalExistingRoads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WaMunicipalExistingRoads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaMunicipalExistingRoads_3.addFeatures(features_WaMunicipalExistingRoads_3);
var lyr_WaMunicipalExistingRoads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaMunicipalExistingRoads_3, 
                style: style_WaMunicipalExistingRoads_3,
                popuplayertitle: 'Wa Municipal Existing Roads ',
                interactive: true,
                title: '<img src="styles/legend/WaMunicipalExistingRoads_3.png" /> Wa Municipal Existing Roads '
            });
var format_WaMunicipalProposedRoads_4 = new ol.format.GeoJSON();
var features_WaMunicipalProposedRoads_4 = format_WaMunicipalProposedRoads_4.readFeatures(json_WaMunicipalProposedRoads_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WaMunicipalProposedRoads_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaMunicipalProposedRoads_4.addFeatures(features_WaMunicipalProposedRoads_4);
var lyr_WaMunicipalProposedRoads_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaMunicipalProposedRoads_4, 
                style: style_WaMunicipalProposedRoads_4,
                popuplayertitle: 'Wa Municipal Proposed Roads',
                interactive: true,
                title: '<img src="styles/legend/WaMunicipalProposedRoads_4.png" /> Wa Municipal Proposed Roads'
            });

lyr_OSMStandard_0.setVisible(true);lyr_AgrarianLand_1.setVisible(true);lyr_PublicParcels_2.setVisible(true);lyr_WaMunicipalExistingRoads_3.setVisible(true);lyr_WaMunicipalProposedRoads_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_AgrarianLand_1,lyr_PublicParcels_2,lyr_WaMunicipalExistingRoads_3,lyr_WaMunicipalProposedRoads_4];
lyr_AgrarianLand_1.set('fieldAliases', {'crop': 'crop', 'yield per ha': 'yield per ha', });
lyr_PublicParcels_2.set('fieldAliases', {'parcel_id': 'parcel_id', 'owner': 'owner', 'status': 'status', });
lyr_WaMunicipalExistingRoads_3.set('fieldAliases', {'name': 'name', 'type': 'type', });
lyr_WaMunicipalProposedRoads_4.set('fieldAliases', {'name': 'name', 'type': 'type', });
lyr_AgrarianLand_1.set('fieldImages', {'crop': 'TextEdit', 'yield per ha': 'TextEdit', });
lyr_PublicParcels_2.set('fieldImages', {'parcel_id': '', 'owner': '', 'status': '', });
lyr_WaMunicipalExistingRoads_3.set('fieldImages', {'name': 'TextEdit', 'type': 'TextEdit', });
lyr_WaMunicipalProposedRoads_4.set('fieldImages', {'name': 'TextEdit', 'type': 'TextEdit', });
lyr_AgrarianLand_1.set('fieldLabels', {'crop': 'header label - always visible', 'yield per ha': 'header label - always visible', });
lyr_PublicParcels_2.set('fieldLabels', {'parcel_id': 'header label - always visible', 'owner': 'header label - always visible', 'status': 'header label - always visible', });
lyr_WaMunicipalExistingRoads_3.set('fieldLabels', {'name': 'header label - always visible', 'type': 'header label - always visible', });
lyr_WaMunicipalProposedRoads_4.set('fieldLabels', {'name': 'header label - always visible', 'type': 'header label - always visible', });
lyr_WaMunicipalProposedRoads_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});