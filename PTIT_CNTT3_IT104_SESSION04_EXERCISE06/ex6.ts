type Product ={
    id : string;
    name: string;
    price: number;
    category:{
        id: string;
        name: string;
    };
    discount?: number;
};

const listProduct: Product[] = [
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
function getFinalPrice(product: Product): number {
    if (product.discount) {
        return product.price - (product.price * product.discount / 100);
    }   
return product.price;
}

function printProductInfo(product: Product): void {
    console.log(` Tên: ${product.name}`);
    console.log(` Giá gốc: ${product.price.toLocaleString('vi-VN')} VND`);

    if (product.discount) {
        const final = getFinalPrice(product);
        console.log(` Giá sau giảm: ${final.toLocaleString('vi-VN')} VND`);
    }

    console.log(` Danh mục: ${product.category.name}`);
    console.log(); 
}

listProduct.forEach(printProductInfo);