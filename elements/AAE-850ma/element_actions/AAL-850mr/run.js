function(instance, properties, context) {
    let input = instance.data.input;
    input.val('');
    instance.publishState('filename', null);
    instance.publishState('data', []);
    instance.publishState('char', null);
    instance.publishState('headers', []);
    instance.publishState('row_data', null);
    instance.publishState('base64', null);
}