function(instance, properties, context) {
    let input = instance.data.input;
    let div = instance.data.div;

    input.change(function(e){
        e.preventDefault();
        let file = e.target.files[0];

        // map_header: optional JSON string. When non-empty and valid, used as old header -> new header map.
        let mapHeader = null;
        if (properties.map_header && String(properties.map_header).trim()) {
            try {
                mapHeader = JSON.parse(properties.map_header);
                if (typeof mapHeader !== 'object' || mapHeader === null || Array.isArray(mapHeader)) {
                    mapHeader = null;
                }
            } catch (err) {
                mapHeader = null;
            }
        }

        if(file){
            instance.publishState('filename', file.name );
            div.text(file.name);
            
            let reader = new FileReader()
            let reader1 = new FileReader()
            
            reader.readAsArrayBuffer(file)
            reader.onload = function(){
                 instance.publishState('char',Encoding.detect( new Uint8Array(reader.result) ))
            }
            
            reader1.readAsDataURL(file)
            reader1.onload = function(){
            	   instance.publishState('base64', reader1.result)
            }

            let json = new Array();
            let data = new Array();

            Papa.parse(file,{
                header: true,
                step: function(row){
                    json.push(JSON.stringify(row.data));
                    data.push(row.data);
                },
                complete: function(results){
                    instance.publishState('data', json);
                    
                    let keyList = (data.length > 0 && data[0]) ? Object.keys(data[0]) : (results.meta && results.meta.fields ? results.meta.fields : []);
                    instance.publishState('headers', keyList);
                    
                    if( keyList.length > 0){
                        let row_data = {};
                        
                        // key分データを作る
                        for(let k = 0; k<keyList.length; k++){
                            //console.log(keyList[k])
                            row_data[keyList[k]] = [];
                            //console.log(row_data)
                            
                            // json行数分データを作る
                            for(let i = 0; i< data.length; i++){
                                row_data[keyList[k]].push(data[i][keyList[k]])
                            }
                        }

                        instance.publishState('row_data', JSON.stringify(row_data))
                    }

                    // mapped_data / mapped_base64: only when map_header is set and valid
                    if (mapHeader) {
                        var newHeaderList = keyList.map(function(k) { return mapHeader[k] !== undefined ? mapHeader[k] : k; });
                        var mappedData = data.map(function(row) {
                            var newRow = {};
                            keyList.forEach(function(k) {
                                newRow[mapHeader[k] !== undefined ? mapHeader[k] : k] = row[k];
                            });
                            return newRow;
                        });
                        instance.publishState('mapped_data', mappedData.map(function(r) { return JSON.stringify(r); }));

                        var csvStr = Papa.unparse(mappedData, { columns: newHeaderList });
                        var base64Str = btoa(unescape(encodeURIComponent(csvStr)));
                        instance.publishState('mapped_base64', 'data:text/csv;base64,' + base64Str);
                    } else {
                        instance.publishState('mapped_data', null);
                        instance.publishState('mapped_base64', null);
                    }
                }
            });
        
        }else{
            instance.publishState('filename', null);
            instance.publishState('base64', null);
            instance.publishState('mapped_data', null);
            instance.publishState('mapped_base64', null);
        }
        
        instance.triggerEvent("change");
        
    });

    
}