const products = [
  {
    id: "1",
    name: "iPhone 14",
    price: 1000,
    category: "celulares",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=500",
    stock: 10,
    description: "Último modelo de Apple.",
  },
  {
    id: "2",
    name: "Samsung S23",
    price: 900,
    category: "celulares",
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=500",
    stock: 8,
    description: "Alta gama de Samsung.",
  },
  {
    id: "3",
    name: "iPad Pro",
    price: 1200,
    category: "tablets",
    img: 'https://images.unsplash.com/photo-1527698266440-12104e498b76?q=80&w=500', 
    stock: 5,
    description: "Ideal para diseño y trabajo.",
  },
  {
    id: "4",
    name: "MacBook Air",
    price: 1500,
    category: "notebooks",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=500",
    stock: 3,
    description: "Ligera y potente con chip M2.",
  },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500);
  });
};

export const getProductById = (productId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((prod) => prod.id === productId));
    }, 500);
  });
};

export const getProductsByCategory = (categoryId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.filter((prod) => prod.category === categoryId));
    }, 500);
  });
};
