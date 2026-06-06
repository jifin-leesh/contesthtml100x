function additems(){
    const cart = document.querySelector('.cart');
    const itemList = cart.querySelector('p');
    const newItem = document.createElement('div');
    newItem.textContent = 'New Item';
    cart.appendChild(newItem);
}