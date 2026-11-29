interface Item {
  type: "book" | "electronics" | "clothing";
  id: string;
  price: number;
}

interface Book extends Item {
  type: "book";
  title: string;
  author: string;
}

interface Electronics extends Item {
  type: "electronics";
  item: string;
  model: string;
  warranty?: number;
}

interface Clothing extends Item {
  type: "clothing";
  item: string;
  brand: string;
  size?: "S" | "M" | "L";
}

type Product = Book | Electronics | Clothing;

class Collection<T> {
  public items: T[];

  constructor(items: T[]) {
    this.items = items;
  }

  getAll() {
    return this.items;
  }

  filter(callback: (items: T) => boolean): T[] {
    return this.items.filter(callback);
  }
}

  function renderProduct(product: Product) {
    let description: string;

    switch(product.type) {
      case "book": 
        description = `Book: ${product.title} by ${product.author}`;
        break;
      case "electronics":
        description = product.warranty ? 
              `Electronics: ${product.item} - ${product.model} - Warranty: ${product.warranty} year(s)` : `Electronics: ${product.item} - ${product.model}`;
        break;
      case "clothing":
        description = product.size ? `Clothing: ${product.item} by ${product.brand} - Size ${product.size}`: `Clothing: ${product.item} by ${product.brand} `;
        break;
      default:
        throw new Error(`Unknown product type: ${JSON.stringify(product)}`);
    }

    return `<div class="item" id="${product.id}">
        <div class="price">${product.price}</div>
        <p>${description}</p>
    </div>`
  }

const products = new Collection<Product>([
  {
    type: "book",
    id: "1",
    price: 19.99,
    title: "The Hobbit",
    author: "J.R.R. Tolkien"
  },
  {
    type: "electronics",
    id: "2",
    price: 499.99,
    item: "Laptop",
    model: "XPS 13",
    warranty: 2
  },
  {
    type: "clothing",
    id: "3",
    price: 29.99,
    item: "T-Shirt",
    brand: "Nike",
    size: "M"
  }
]);

function showProducts(filter?: Product["type"]) {
  const output = document.querySelector<HTMLDivElement>("#output")!;
  
  const filteredProducts = filter ? products.filter((product) => product.type === filter) : products.getAll();

  output.innerHTML = filteredProducts.map((product) => renderProduct(product)).join("");
}

const all = document.querySelector<HTMLButtonElement>("#all")!;
all.addEventListener("click", () => showProducts());

const books = document.querySelector<HTMLButtonElement>("#books")!;
books.addEventListener("click", () => showProducts("book"));

const electronics = document.querySelector<HTMLButtonElement>("#electronics")!;
electronics.addEventListener("click", () => showProducts("electronics"));

const clothings = document.querySelector<HTMLButtonElement>("#clothing")!;
clothings.addEventListener("click", () => showProducts("clothing"));

document.addEventListener("DOMContentLoaded", () => showProducts());