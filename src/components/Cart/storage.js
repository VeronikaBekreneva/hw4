export const getCartByLS = () => {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : {};
};

export const saveCartByLS = (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
};
