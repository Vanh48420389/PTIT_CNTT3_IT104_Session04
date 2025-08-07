const handleUnionType = (input: string | number) => {
    if (typeof input === 'string') {
        console.log(input.length);
    } else {
        if (input % 2 === 0) {
            console.log(`${input} la so chan.`);
        } else {
            console.log(`${input} la so le.`);
        }
    }
}

        handleUnionType("calonancabe");
        handleUnionType(10);
