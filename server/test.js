const axios = require("axios");

async function test() {
  try {
    const res = await axios.get(
      "https://world.openfoodfacts.org/cgi/search.pl",
      {
        params: {
          search_terms: "banana",
          search_simple: 1,
          json: 1,
        },
      }
    );

    console.log("Success!");
    console.log(res.data.products.length);
  } catch (err) {
    console.log(err.message);
  }
}

test();