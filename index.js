const data = await fetch('http://localhost:5000/api/products').then((res) => res.json());
console.log(data);

const template = document.querySelector('#templateProduct');
const catalog = document.querySelector('.catalog');

function createProductCard(product) {
  const card = template.content.cloneNode(true);

  const image = card.querySelector('.catalog__product-image');
  image.src = `http://localhost:5000/${product.image_url}`;
  image.alt = product.name || 'Продукт';

  const title = card.querySelector('.catalog__product-name');
  title.textContent = product.name;

  const description = card.querySelector('.catalog__product-description');
  description.textContent = product.description || 'Описание недоступно';

  const price = card.querySelector('.catalog__product-price');
  price.textContent = product.price ? `${product.price} руб/кг` : 'Цена не указана';

  catalog.appendChild(card);
}

data.forEach(createProductCard);
