function(instance, context) {
    instance.canvas.height('auto');
    instance.canvas.width('auto');
    instance.canvas.css('display', 'flex');
    instance.canvas.css({'cursor': 'pointer'})
    
    let input = $('<input type="file" />');
    input.css('display', 'none')
    
    let label = $('<label></label>');
    let div = $('<div>ファイルを選択</div>');
    
    label.width('100%');
    label.css({'cursor': 'pointer'})
    label.css('display', 'flex');
    label.css('box-sizing','border-box');
    label.css('justify-content','center');
    label.css('align-items','center');
    
    label.append(input).append(div);
    instance.canvas.append(label);
    
    instance.data.input = input;
    instance.data.label = label;
    instance.data.div = div;
    
    let reader = new FileReader();
    instance.data.reader = reader;
    
    reader.onload = function(){
        instance.triggerEvent('change')
    }

}