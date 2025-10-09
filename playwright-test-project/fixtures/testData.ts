export const TEST_DATA = {
  users: {
    standard: {
      username: "standard_user",
      password: "secret_sauce",
    },
    locked: {
      username: "locked_out_user",
      password: "secret_sauce",
    },
    problem: {
      username: "problem_user",
      password: "secret_sauce",
    },
  },
  products: {
    backpack: {
      name: "Sauce Labs Backpack",
      price: "$29.99",
      description: "carry.allTheThings()",
      selector: "sauce-labs-backpack",
    },
    bikeLight: {
      name: "Sauce Labs Bike Light",
      price: "$9.99",
      description: "A red light isn't the desired state",
      selector: "sauce-labs-bike-light",
    },
    tshirt: {
      name: "Sauce Labs Bolt T-Shirt",
      price: "$15.99",
      description: "Get your testing superhero on",
      selector: "sauce-labs-bolt-t-shirt",
    },
  },
  urls: {
    base: "https://saucedemo.com",
    inventory: "https://www.saucedemo.com/inventory.html",
    cart: "https://www.saucedemo.com/cart.html",
  },
};
