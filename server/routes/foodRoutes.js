const express = require("express");
const axios = require("axios");

const router = express.Router();

// Search Food
router.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({
        message: "Please enter a food name",
      });
    }

    const response = await axios.get(
      "https://world.openfoodfacts.org/cgi/search.pl",
      {
        params: {
          search_terms: query,
          search_simple: 1,
          action: "process",
          json: 1,
          page_size: 5,
        },
      }
    );

    const products = response.data.products || [];

    if (products.length === 0) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    const formattedProducts = products.map((item) => ({
      product_name: item.product_name || "Unknown Product",
      nutriments: {
        energy_kcal_100g: item.nutriments?.energy_kcal_100g ?? 0,
        proteins_100g: item.nutriments?.proteins_100g ?? 0,
        fat_100g: item.nutriments?.fat_100g ?? 0,
        carbohydrates_100g:
          item.nutriments?.carbohydrates_100g ?? 0,
      },
    }));

    res.json({
      products: formattedProducts,
    });
  } catch (error) {
    console.error("Food Search Error:", error.message);

    res.status(500).json({
      message: "Food search failed",
    });
  }
});

module.exports = router;