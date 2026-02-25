function(instance, properties) {
    let div = $('<div></div>');
    div.text('ファイルを選択');
    div.width('100%');
    div.height('100%');
    div.css('box-sizing','border-box');
    div.css('color', properties.bubble.font_color());
    div.css('text-align', properties.bubble.font_alignment());
    div.css('font-size', properties.bubble.font_size());
    instance.canvas.append(div);
}