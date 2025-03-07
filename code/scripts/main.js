const discountInput = document.getElementById("discount-group_input");
const discountButton = document.getElementById("discount-group_button");

const arrayOfTopSellingItems = document.querySelectorAll(
  ".top-selling-block .arrivals-list-item"
);

const prices = [];
arrayOfTopSellingItems.forEach(el => prices.push(Number(el.querySelector('.arrivals-list-item-price span:nth-child(1)').innerHTML.slice(0, el.querySelector('span:nth-child(1)').innerHTML.length - 1))))

discountInput.addEventListener("input", (event) => {
  const inptValue = Number(event.target.value);
  if (inptValue < 1 || inptValue > 54) {
    return discountButton.setAttribute('disabled', 'true')
  } else {
    return discountButton.removeAttribute('disabled')
  };
});

discountButton.addEventListener('click', (event) => {
  arrayOfTopSellingItems.forEach((el, idx) => {
    const price = prices[idx]
    const discount = Number(discountInput.value)
    const newPrice = price * (Number(discount) / 100)
    const box = el.querySelector('.arrivals-list-item-price')
    box.innerHTML = `
      <span>${(String(newPrice).includes('.') ? (price - newPrice).toFixed(2) : price - newPrice)}$</span>
      <span>${price}$</span>
      <span>${discount}%</span>
    `
  })
})
