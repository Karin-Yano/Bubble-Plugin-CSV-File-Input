function(instance, properties, context) {
    let input = instance.data.input;
    let reader = instance.data.reader;
    let div = instance.data.div;
    
    let col1 = properties.col1;
    let col2 = properties.col2;
    let col3 = properties.col3;
    
    input.change(function(e){
        e.preventDefault();
        let file = e.target.files[0];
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
                    
                    let keyList = Object.keys(data[0]);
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
                }
            });
        
        }else{
            instance.publishState('filename', null)
            instance.publishState('base64', null)
        }
        
        instance.triggerEvent("change");
        
    });

    
}