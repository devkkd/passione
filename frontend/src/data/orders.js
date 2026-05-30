export const orders = [
  {
    id: "ORD-1234567890",
    date: "March 20, 2026, 14:54:00",
    estimatedDelivery: "March 30, 2026",
    status: "Order Placed",
    deliveryStatus: "estimate", // "estimate" | "delivered" | "returned"
    payment: "Success | PayPal",
    items: [
      {
        productId: 1,
        title: "Opal & Iolite Blue Topaz Earrings",
        description: "Opal & Iolite Drop Earrings – Blue Topaz & Silver Statement Earrings",
        image: "/images/home/hero.png",
        price: 1500.00,
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-9876543210",
    date: "March 20, 2026, 14:54:00",
    estimatedDelivery: "March 30, 2026",
    status: "Order Placed",
    deliveryStatus: "delivered",
    payment: "Success | PayPal",
    items: [
      {
        productId: 2,
        title: "Opal & Iolite Blue Topaz Earrings",
        description: "Opal & Iolite Drop Earrings – Blue Topaz & Silver Statement Earrings",
        image: "/images/home/hero.png",
        price: 1500.00,
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-1122334455",
    date: "March 20, 2026, 14:54:00",
    estimatedDelivery: "March 30, 2026",
    status: "Order Placed",
    deliveryStatus: "returned",
    payment: "Success | PayPal",
    items: [
      {
        productId: 3,
        title: "Opal & Iolite Blue Topaz Earrings",
        description: "Opal & Iolite Drop Earrings – Blue Topaz & Silver Statement Earrings",
        image: "/images/home/hero.png",
        price: 1500.00,
        quantity: 1,
      },
    ],
  },
];
