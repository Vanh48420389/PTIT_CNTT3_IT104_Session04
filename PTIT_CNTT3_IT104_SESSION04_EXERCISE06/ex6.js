var listProduct = [
    {
        id: "P001",
        name: "Áo sơ mi",
        price: 300000,
        category: {
            id: "C001",
            name: "Thời trang nam"
        },
        discount: 20
    },
    {
        id: "P002",
        name: "Tai nghe Bluetooth",
        price: 500000,
        category: {
            id: "C002",
            name: "Phụ kiện công nghệ"
        }
    },
    {
        id: "P003",
        name: "Giày thể thao",
        price: 1200000,
        category: {
            id: "C001",
            name: "Thời trang nam"
        },
        discount: 15
    }
];
function getFinalPrice(product) {
    if (product.discount) {
        return product.price - (product.price * product.discount / 100);
    }
    return product.price;
}
function printProductInfo(product) {
    console.log(" T\u00EAn: ".concat(product.name));
    console.log(" Gi\u00E1 g\u1ED1c: ".concat(product.price.toLocaleString('vi-VN'), " VND"));
    if (product.discount) {
        var final = getFinalPrice(product);
        console.log(" Gi\u00E1 sau gi\u1EA3m: ".concat(final.toLocaleString('vi-VN'), " VND"));
    }
    console.log(" Danh m\u1EE5c: ".concat(product.category.name));
    console.log();
}
listProduct.forEach(printProductInfo);
