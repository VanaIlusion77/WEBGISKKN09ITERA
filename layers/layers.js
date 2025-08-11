var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BatasDesaMargoMulyo_2 = new ol.format.GeoJSON();
var features_BatasDesaMargoMulyo_2 = format_BatasDesaMargoMulyo_2.readFeatures(json_BatasDesaMargoMulyo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesaMargoMulyo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesaMargoMulyo_2.addFeatures(features_BatasDesaMargoMulyo_2);
var lyr_BatasDesaMargoMulyo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesaMargoMulyo_2, 
                style: style_BatasDesaMargoMulyo_2,
                popuplayertitle: 'Batas Desa Margo Mulyo',
                interactive: true,
                title: '<img src="styles/legend/BatasDesaMargoMulyo_2.png" /> Batas Desa Margo Mulyo'
            });
var format_JalanMargoMulyo_3 = new ol.format.GeoJSON();
var features_JalanMargoMulyo_3 = format_JalanMargoMulyo_3.readFeatures(json_JalanMargoMulyo_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanMargoMulyo_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanMargoMulyo_3.addFeatures(features_JalanMargoMulyo_3);
var lyr_JalanMargoMulyo_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanMargoMulyo_3, 
                style: style_JalanMargoMulyo_3,
                popuplayertitle: 'Jalan Margo Mulyo',
                interactive: false,
                title: '<img src="styles/legend/JalanMargoMulyo_3.png" /> Jalan Margo Mulyo'
            });
var format_LOKASI_UMKM_DESA_MARGO_MULYO_4 = new ol.format.GeoJSON();
var features_LOKASI_UMKM_DESA_MARGO_MULYO_4 = format_LOKASI_UMKM_DESA_MARGO_MULYO_4.readFeatures(json_LOKASI_UMKM_DESA_MARGO_MULYO_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LOKASI_UMKM_DESA_MARGO_MULYO_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LOKASI_UMKM_DESA_MARGO_MULYO_4.addFeatures(features_LOKASI_UMKM_DESA_MARGO_MULYO_4);
cluster_LOKASI_UMKM_DESA_MARGO_MULYO_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_LOKASI_UMKM_DESA_MARGO_MULYO_4
});
var lyr_LOKASI_UMKM_DESA_MARGO_MULYO_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_LOKASI_UMKM_DESA_MARGO_MULYO_4, 
                style: style_LOKASI_UMKM_DESA_MARGO_MULYO_4,
                popuplayertitle: 'LOKASI_UMKM_DESA_MARGO_MULYO',
                interactive: true,
    title: 'LOKASI_UMKM_DESA_MARGO_MULYO<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_0.png" /> Baju<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_1.png" /> Bengkel<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_2.png" /> Fotocopy & Printing<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_3.png" /> Jasa<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_4.png" /> Makanan<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_5.png" /> Minuman<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_6.png" /> Pertanian<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_7.png" /> Sayur<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_8.png" /> Sembako<br />\
    <img src="styles/legend/LOKASI_UMKM_DESA_MARGO_MULYO_4_9.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_BatasDesaMargoMulyo_2.setVisible(true);lyr_JalanMargoMulyo_3.setVisible(true);lyr_LOKASI_UMKM_DESA_MARGO_MULYO_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatellite_1,lyr_BatasDesaMargoMulyo_2,lyr_JalanMargoMulyo_3,lyr_LOKASI_UMKM_DESA_MARGO_MULYO_4];
lyr_BatasDesaMargoMulyo_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', });
lyr_JalanMargoMulyo_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'name': 'name', 'highway': 'highway', 'waterway': 'waterway', 'aerialway': 'aerialway', 'barrier': 'barrier', 'man_made': 'man_made', 'railway': 'railway', 'z_order': 'z_order', 'other_tags': 'other_tags', 'Shape_Leng': 'Shape_Leng', });
lyr_LOKASI_UMKM_DESA_MARGO_MULYO_4.set('fieldAliases', {'Dusun': 'Dusun', 'No': 'No', 'Nama_Toko_': 'Nama_Toko_', 'Nama_Pemil': 'Nama_Pemil', 'No__HP': 'No__HP', 'Kategori': 'Kategori', 'Jam_Operas': 'Jam_Operas', 'Request_Re': 'Request_Re', 'Menu___Jas': 'Menu___Jas', 'Field10': 'Field10', 'Field11': 'Field11', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_BatasDesaMargoMulyo_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', });
lyr_JalanMargoMulyo_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'osm_id': 'TextEdit', 'name': 'TextEdit', 'highway': 'TextEdit', 'waterway': 'TextEdit', 'aerialway': 'TextEdit', 'barrier': 'TextEdit', 'man_made': 'TextEdit', 'railway': 'TextEdit', 'z_order': 'TextEdit', 'other_tags': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_LOKASI_UMKM_DESA_MARGO_MULYO_4.set('fieldImages', {'Dusun': 'TextEdit', 'No': 'TextEdit', 'Nama_Toko_': 'TextEdit', 'Nama_Pemil': 'TextEdit', 'No__HP': 'TextEdit', 'Kategori': 'TextEdit', 'Jam_Operas': 'TextEdit', 'Request_Re': 'TextEdit', 'Menu___Jas': 'TextEdit', 'Field10': 'TextEdit', 'Field11': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_BatasDesaMargoMulyo_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', });
lyr_JalanMargoMulyo_3.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'name': 'no label', 'highway': 'no label', 'waterway': 'no label', 'aerialway': 'no label', 'barrier': 'no label', 'man_made': 'no label', 'railway': 'no label', 'z_order': 'no label', 'other_tags': 'no label', 'Shape_Leng': 'no label', });
lyr_LOKASI_UMKM_DESA_MARGO_MULYO_4.set('fieldLabels', {'Dusun': 'no label', 'No': 'no label', 'Nama_Toko_': 'no label', 'Nama_Pemil': 'no label', 'No__HP': 'no label', 'Kategori': 'no label', 'Jam_Operas': 'no label', 'Request_Re': 'no label', 'Menu___Jas': 'no label', 'Field10': 'no label', 'Field11': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_LOKASI_UMKM_DESA_MARGO_MULYO_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});