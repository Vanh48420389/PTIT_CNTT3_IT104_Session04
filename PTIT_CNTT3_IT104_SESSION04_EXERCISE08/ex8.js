function calculateTotal(order) {
    return order.items.reduce(function (total, item) {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printOrder(order) {
    console.log("\u0110\u01A1n h\u00E0ng: #".concat(order.orderId));
    console.log("Kh\u00E1ch h\u00E0ng: ".concat(order.customerName));
    console.log("S\u1EA3n ph\u1EA9m:");
    order.items.forEach(function (item) {
        var total = item.product.price * item.quantity;
        console.log("- ".concat(item.product.name, " \u00D7 ").concat(item.quantity, " \u2192 ").concat(total.toLocaleString(), " VND"));
    });
    var totalOrder = calculateTotal(order);
    console.log("T\u1ED5ng c\u1ED9ng: ".concat(totalOrder.toLocaleString(), " VND"));
    if (order.note) {
        console.log("Ghi ch\u00FA: ".concat(order.note));
    }
}
var product1 = { id: "p1", name: "Áo sơ mi", price: 250000 };
var product2 = { id: "p2", name: "Quần tây", price: 400000 };
var orderExample = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        { product: product1, quantity: 2 },
        { product: product2, quantity: 1 }
    ],
    note: "Giao sau 18h"
};
printOrder(orderExample);
