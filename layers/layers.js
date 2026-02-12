var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_FEB10_1 = new ol.layer.Tile({
            'title': 'FEB10',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'images/{z}/{x}/{y}.png'
            })
        });
var format_Routesroutes_2 = new ol.format.GeoJSON();
var features_Routesroutes_2 = format_Routesroutes_2.readFeatures(json_Routesroutes_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Routesroutes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Routesroutes_2.addFeatures(features_Routesroutes_2);
var lyr_Routesroutes_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Routesroutes_2, 
                style: style_Routesroutes_2,
                popuplayertitle: 'Routes — routes',
                interactive: true,
    title: 'Routes — routes<br />\
    <img src="styles/legend/Routesroutes_2_0.png" /> Inondée<br />\
    <img src="styles/legend/Routesroutes_2_1.png" /> Non affecté<br />' });
var format_Batimentbatiments_ms_buildings_footprints_3 = new ol.format.GeoJSON();
var features_Batimentbatiments_ms_buildings_footprints_3 = format_Batimentbatiments_ms_buildings_footprints_3.readFeatures(json_Batimentbatiments_ms_buildings_footprints_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batimentbatiments_ms_buildings_footprints_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batimentbatiments_ms_buildings_footprints_3.addFeatures(features_Batimentbatiments_ms_buildings_footprints_3);
var lyr_Batimentbatiments_ms_buildings_footprints_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batimentbatiments_ms_buildings_footprints_3, 
                style: style_Batimentbatiments_ms_buildings_footprints_3,
                popuplayertitle: 'Batiment — batiments_ms_buildings_footprints',
                interactive: true,
    title: 'Batiment — batiments_ms_buildings_footprints<br />\
    <img src="styles/legend/Batimentbatiments_ms_buildings_footprints_3_0.png" /> Inondée<br />\
    <img src="styles/legend/Batimentbatiments_ms_buildings_footprints_3_1.png" /> Non affecté<br />' });
var format_Zonedintert_4 = new ol.format.GeoJSON();
var features_Zonedintert_4 = format_Zonedintert_4.readFeatures(json_Zonedintert_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonedintert_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonedintert_4.addFeatures(features_Zonedintert_4);
var lyr_Zonedintert_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonedintert_4, 
                style: style_Zonedintert_4,
                popuplayertitle: 'Zone d\'interêt',
                interactive: true,
                title: '<img src="styles/legend/Zonedintert_4.png" /> Zone d\'interêt'
            });
var group_Cartedebase = new ol.layer.Group({
                                layers: [lyr_Routesroutes_2,lyr_Batimentbatiments_ms_buildings_footprints_3,lyr_Zonedintert_4,],
                                fold: 'open',
                                title: 'Carte de base'});

lyr_GoogleSatellite_0.setVisible(true);lyr_FEB10_1.setVisible(true);lyr_Routesroutes_2.setVisible(true);lyr_Batimentbatiments_ms_buildings_footprints_3.setVisible(true);lyr_Zonedintert_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_FEB10_1,group_Cartedebase];
lyr_Routesroutes_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', 'inundated': 'inundated', 'length': 'length', '_mean': '_mean', });
lyr_Batimentbatiments_ms_buildings_footprints_3.set('fieldAliases', {'fid': 'fid', 'type': 'type', 'layer': 'layer', 'path': 'path', 'damaged': 'damaged', 'geo_type': 'geo_type', '_mean': '_mean', });
lyr_Zonedintert_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'admin_level': 'admin_level', 'place': 'place', 'official_name:es': 'official_name:es', 'official_name:de': 'official_name:de', 'name:ks': 'name:ks', 'name:cs': 'name:cs', 'name:azb': 'name:azb', 'alt_name:es': 'alt_name:es', 'name:de': 'name:de', 'name:ary': 'name:ary', 'wikipedia:ar': 'wikipedia:ar', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'type': 'type', 'source:population': 'source:population', 'ref:MA:HCP': 'ref:MA:HCP', 'ref': 'ref', 'population:date': 'population:date', 'population': 'population', 'official_name:ar': 'official_name:ar', 'official_name': 'official_name', 'network': 'network', 'name:ur': 'name:ur', 'name:uk': 'name:uk', 'name:ru': 'name:ru', 'name:ro': 'name:ro', 'name:pl': 'name:pl', 'name:fr': 'name:fr', 'name:fa': 'name:fa', 'name:es': 'name:es', 'name:en': 'name:en', 'name:ber': 'name:ber', 'name:ar': 'name:ar', 'name': 'name', 'check_date': 'check_date', 'boundary': 'boundary', 'alt_name:ar': 'alt_name:ar', 'ISO3166-2': 'ISO3166-2', });
lyr_Routesroutes_2.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'ref': '', 'oneway': '', 'maxspeed': '', 'layer': '', 'bridge': '', 'tunnel': '', 'inundated': '', 'length': '', '_mean': '', });
lyr_Batimentbatiments_ms_buildings_footprints_3.set('fieldImages', {'fid': '', 'type': '', 'layer': '', 'path': '', 'damaged': '', 'geo_type': '', '_mean': '', });
lyr_Zonedintert_4.set('fieldImages', {'fid': 'Range', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'admin_level': 'TextEdit', 'place': 'TextEdit', 'official_name:es': 'TextEdit', 'official_name:de': 'TextEdit', 'name:ks': 'TextEdit', 'name:cs': 'TextEdit', 'name:azb': 'TextEdit', 'alt_name:es': 'TextEdit', 'name:de': 'TextEdit', 'name:ary': 'TextEdit', 'wikipedia:ar': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'type': 'TextEdit', 'source:population': 'TextEdit', 'ref:MA:HCP': 'TextEdit', 'ref': 'TextEdit', 'population:date': 'TextEdit', 'population': 'TextEdit', 'official_name:ar': 'TextEdit', 'official_name': 'TextEdit', 'network': 'TextEdit', 'name:ur': 'TextEdit', 'name:uk': 'TextEdit', 'name:ru': 'TextEdit', 'name:ro': 'TextEdit', 'name:pl': 'TextEdit', 'name:fr': 'TextEdit', 'name:fa': 'TextEdit', 'name:es': 'TextEdit', 'name:en': 'TextEdit', 'name:ber': 'TextEdit', 'name:ar': 'TextEdit', 'name': 'TextEdit', 'check_date': 'TextEdit', 'boundary': 'TextEdit', 'alt_name:ar': 'TextEdit', 'ISO3166-2': 'TextEdit', });
lyr_Routesroutes_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'inundated': 'no label', 'length': 'no label', '_mean': 'no label', });
lyr_Batimentbatiments_ms_buildings_footprints_3.set('fieldLabels', {'fid': 'no label', 'type': 'no label', 'layer': 'no label', 'path': 'no label', 'damaged': 'no label', 'geo_type': 'no label', '_mean': 'no label', });
lyr_Zonedintert_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'admin_level': 'no label', 'place': 'no label', 'official_name:es': 'no label', 'official_name:de': 'no label', 'name:ks': 'no label', 'name:cs': 'no label', 'name:azb': 'no label', 'alt_name:es': 'no label', 'name:de': 'no label', 'name:ary': 'no label', 'wikipedia:ar': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'type': 'no label', 'source:population': 'no label', 'ref:MA:HCP': 'no label', 'ref': 'no label', 'population:date': 'no label', 'population': 'no label', 'official_name:ar': 'no label', 'official_name': 'no label', 'network': 'no label', 'name:ur': 'no label', 'name:uk': 'no label', 'name:ru': 'no label', 'name:ro': 'no label', 'name:pl': 'no label', 'name:fr': 'no label', 'name:fa': 'no label', 'name:es': 'no label', 'name:en': 'no label', 'name:ber': 'no label', 'name:ar': 'no label', 'name': 'no label', 'check_date': 'no label', 'boundary': 'no label', 'alt_name:ar': 'no label', 'ISO3166-2': 'no label', });
lyr_Zonedintert_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});