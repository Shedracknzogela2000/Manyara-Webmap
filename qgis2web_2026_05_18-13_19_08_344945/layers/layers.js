var wms_layers = [];


        var lyr_EsriImagery_0 = new ol.layer.Tile({
            'title': 'Esri Imagery',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_2 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Eneolote_3 = new ol.format.GeoJSON();
var features_Eneolote_3 = format_Eneolote_3.readFeatures(json_Eneolote_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eneolote_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eneolote_3.addFeatures(features_Eneolote_3);
var lyr_Eneolote_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eneolote_3, 
                style: style_Eneolote_3,
                popuplayertitle: 'Eneo lote',
                interactive: true,
                title: '<img src="styles/legend/Eneolote_3.png" /> Eneo lote'
            });
var format_Eneolililoathiriwa_4 = new ol.format.GeoJSON();
var features_Eneolililoathiriwa_4 = format_Eneolililoathiriwa_4.readFeatures(json_Eneolililoathiriwa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eneolililoathiriwa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eneolililoathiriwa_4.addFeatures(features_Eneolililoathiriwa_4);
var lyr_Eneolililoathiriwa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eneolililoathiriwa_4, 
                style: style_Eneolililoathiriwa_4,
                popuplayertitle: 'Eneo lililoathiriwa',
                interactive: true,
                title: '<img src="styles/legend/Eneolililoathiriwa_4.png" /> Eneo lililoathiriwa'
            });
var format_KisimaKirefu_5 = new ol.format.GeoJSON();
var features_KisimaKirefu_5 = format_KisimaKirefu_5.readFeatures(json_KisimaKirefu_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KisimaKirefu_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KisimaKirefu_5.addFeatures(features_KisimaKirefu_5);
var lyr_KisimaKirefu_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KisimaKirefu_5, 
                style: style_KisimaKirefu_5,
                popuplayertitle: 'Kisima Kirefu',
                interactive: true,
                title: '<img src="styles/legend/KisimaKirefu_5.png" /> Kisima Kirefu'
            });
var format_Mbauti_6 = new ol.format.GeoJSON();
var features_Mbauti_6 = format_Mbauti_6.readFeatures(json_Mbauti_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mbauti_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mbauti_6.addFeatures(features_Mbauti_6);
var lyr_Mbauti_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mbauti_6, 
                style: style_Mbauti_6,
                popuplayertitle: 'Mbauti',
                interactive: true,
                title: '<img src="styles/legend/Mbauti_6.png" /> Mbauti'
            });
var format_VisimavifupiNjoro_7 = new ol.format.GeoJSON();
var features_VisimavifupiNjoro_7 = format_VisimavifupiNjoro_7.readFeatures(json_VisimavifupiNjoro_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VisimavifupiNjoro_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VisimavifupiNjoro_7.addFeatures(features_VisimavifupiNjoro_7);
var lyr_VisimavifupiNjoro_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VisimavifupiNjoro_7, 
                style: style_VisimavifupiNjoro_7,
                popuplayertitle: 'Visima vifupi (Njoro)',
                interactive: true,
                title: '<img src="styles/legend/VisimavifupiNjoro_7.png" /> Visima vifupi (Njoro)'
            });
var format_PalioNjiayamifugo_8 = new ol.format.GeoJSON();
var features_PalioNjiayamifugo_8 = format_PalioNjiayamifugo_8.readFeatures(json_PalioNjiayamifugo_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PalioNjiayamifugo_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PalioNjiayamifugo_8.addFeatures(features_PalioNjiayamifugo_8);
var lyr_PalioNjiayamifugo_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PalioNjiayamifugo_8, 
                style: style_PalioNjiayamifugo_8,
                popuplayertitle: 'Palio(Njia ya mifugo)',
                interactive: true,
                title: '<img src="styles/legend/PalioNjiayamifugo_8.png" /> Palio(Njia ya mifugo)'
            });
var format_NyumbaNdaniyaHifadhi_9 = new ol.format.GeoJSON();
var features_NyumbaNdaniyaHifadhi_9 = format_NyumbaNdaniyaHifadhi_9.readFeatures(json_NyumbaNdaniyaHifadhi_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NyumbaNdaniyaHifadhi_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NyumbaNdaniyaHifadhi_9.addFeatures(features_NyumbaNdaniyaHifadhi_9);
var lyr_NyumbaNdaniyaHifadhi_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NyumbaNdaniyaHifadhi_9, 
                style: style_NyumbaNdaniyaHifadhi_9,
                popuplayertitle: 'Nyumba Ndani ya Hifadhi',
                interactive: true,
                title: '<img src="styles/legend/NyumbaNdaniyaHifadhi_9.png" /> Nyumba Ndani ya Hifadhi'
            });
var format_MipakayaEneo_10 = new ol.format.GeoJSON();
var features_MipakayaEneo_10 = format_MipakayaEneo_10.readFeatures(json_MipakayaEneo_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MipakayaEneo_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MipakayaEneo_10.addFeatures(features_MipakayaEneo_10);
var lyr_MipakayaEneo_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MipakayaEneo_10, 
                style: style_MipakayaEneo_10,
                popuplayertitle: 'Mipaka ya Eneo',
                interactive: true,
                title: '<img src="styles/legend/MipakayaEneo_10.png" /> Mipaka ya Eneo'
            });

lyr_EsriImagery_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_OSMStandard_2.setVisible(true);lyr_Eneolote_3.setVisible(true);lyr_Eneolililoathiriwa_4.setVisible(true);lyr_KisimaKirefu_5.setVisible(true);lyr_Mbauti_6.setVisible(true);lyr_VisimavifupiNjoro_7.setVisible(true);lyr_PalioNjiayamifugo_8.setVisible(true);lyr_NyumbaNdaniyaHifadhi_9.setVisible(true);lyr_MipakayaEneo_10.setVisible(true);
var layersList = [lyr_EsriImagery_0,lyr_GoogleHybrid_1,lyr_OSMStandard_2,lyr_Eneolote_3,lyr_Eneolililoathiriwa_4,lyr_KisimaKirefu_5,lyr_Mbauti_6,lyr_VisimavifupiNjoro_7,lyr_PalioNjiayamifugo_8,lyr_NyumbaNdaniyaHifadhi_9,lyr_MipakayaEneo_10];
lyr_Eneolote_3.set('fieldAliases', {'fid': 'fid', });
lyr_Eneolililoathiriwa_4.set('fieldAliases', {'fid': 'fid', });
lyr_KisimaKirefu_5.set('fieldAliases', {'Na.': 'Na.', 'lat': 'lat', 'lon': 'lon', 'alt': 'alt', 'desc': 'desc', });
lyr_Mbauti_6.set('fieldAliases', {'Na.': 'Na.', 'lat': 'lat', 'lon': 'lon', 'alt': 'alt', 'acc': 'acc', 'time': 'time', 'desc': 'desc', });
lyr_VisimavifupiNjoro_7.set('fieldAliases', {'Na.': 'Na.', 'lat': 'lat', 'lon': 'lon', 'alt': 'alt', 'time': 'time', 'desc': 'desc', });
lyr_PalioNjiayamifugo_8.set('fieldAliases', {'fid': 'fid', });
lyr_NyumbaNdaniyaHifadhi_9.set('fieldAliases', {'Na.': 'Na.', 'Lat': 'Lat', 'Lon': 'Lon', 'Alt': 'Alt', 'Desc': 'Desc', });
lyr_MipakayaEneo_10.set('fieldAliases', {'fid': 'fid', });
lyr_Eneolote_3.set('fieldImages', {'fid': 'TextEdit', });
lyr_Eneolililoathiriwa_4.set('fieldImages', {'fid': 'TextEdit', });
lyr_KisimaKirefu_5.set('fieldImages', {'Na.': 'Range', 'lat': 'TextEdit', 'lon': 'TextEdit', 'alt': 'Range', 'desc': 'TextEdit', });
lyr_Mbauti_6.set('fieldImages', {'Na.': 'Range', 'lat': 'TextEdit', 'lon': 'TextEdit', 'alt': 'Range', 'acc': 'TextEdit', 'time': 'DateTime', 'desc': 'TextEdit', });
lyr_VisimavifupiNjoro_7.set('fieldImages', {'Na.': 'Range', 'lat': 'TextEdit', 'lon': 'TextEdit', 'alt': 'Range', 'time': 'DateTime', 'desc': 'TextEdit', });
lyr_PalioNjiayamifugo_8.set('fieldImages', {'fid': 'TextEdit', });
lyr_NyumbaNdaniyaHifadhi_9.set('fieldImages', {'Na.': 'Range', 'Lat': 'TextEdit', 'Lon': 'TextEdit', 'Alt': 'Range', 'Desc': 'TextEdit', });
lyr_MipakayaEneo_10.set('fieldImages', {'fid': 'TextEdit', });
lyr_Eneolote_3.set('fieldLabels', {'fid': 'no label', });
lyr_Eneolililoathiriwa_4.set('fieldLabels', {'fid': 'no label', });
lyr_KisimaKirefu_5.set('fieldLabels', {'Na.': 'no label', 'lat': 'no label', 'lon': 'no label', 'alt': 'no label', 'desc': 'no label', });
lyr_Mbauti_6.set('fieldLabels', {'Na.': 'no label', 'lat': 'no label', 'lon': 'no label', 'alt': 'no label', 'acc': 'no label', 'time': 'no label', 'desc': 'no label', });
lyr_VisimavifupiNjoro_7.set('fieldLabels', {'Na.': 'no label', 'lat': 'no label', 'lon': 'no label', 'alt': 'no label', 'time': 'no label', 'desc': 'no label', });
lyr_PalioNjiayamifugo_8.set('fieldLabels', {'fid': 'no label', });
lyr_NyumbaNdaniyaHifadhi_9.set('fieldLabels', {'Na.': 'no label', 'Lat': 'no label', 'Lon': 'no label', 'Alt': 'no label', 'Desc': 'no label', });
lyr_MipakayaEneo_10.set('fieldLabels', {'fid': 'no label', });
lyr_MipakayaEneo_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});