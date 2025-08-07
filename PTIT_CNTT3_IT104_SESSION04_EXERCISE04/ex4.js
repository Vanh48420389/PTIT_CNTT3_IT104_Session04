var handleUnionType = function (input) {
    if (typeof input === 'string') {
        console.log(input.length);
    }
    else {
        if (input % 2 === 0) {
            console.log("".concat(input, " la so chan."));
        }
        else {
            console.log("".concat(input, " la so le."));
        }
    }
};
handleUnionType("calonancabe");
handleUnionType(10);
