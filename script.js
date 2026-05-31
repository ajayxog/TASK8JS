async function runFakeStoreTasks() {
  try {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    // ================= Beginner Level =================
    
    // Task 1
    data.forEach(p => console.log(`Title : ${p.title}\nPrice : ${p.price}`));

    // Task 2
    data.forEach(p => console.log(p.title));

    // Task 3
    console.log(`Total Products : ${data.length}`);

    // Task 4
    let categories = [...new Set(data.map(p => p.category))];
    categories.forEach(c => console.log(c));

    // Task 5
    data.filter(p => p.price > 50).forEach(p => console.log(`${p.title} - $${p.price}`));


    // ================= Intermediate Level =================
    
    // Task 6
    data.filter(p => p.price < 50).forEach(p => console.log(`${p.title} - $${p.price}`));

    // Task 7
    console.log(data.find(p => p.price > 100));

    // Task 8
    let searchText = "shirt";
    console.log(data.filter(p => p.title.toLowerCase().includes(searchText)));

    // Task 9
    let elecCount = data.filter(p => p.category === "electronics").length;
    console.log(`Electronics Count : ${elecCount}`);

    // Task 10
    let highestPrice = [...data].sort((a, b) => b.price - a.price)[0];
    console.log(highestPrice);

    // Task 11
    let lowestPrice = [...data].sort((a, b) => a.price - b.price)[0];
    console.log(lowestPrice);

    // Task 12
    let totalPrice = data.reduce((sum, p) => sum + p.price, 0);
    console.log(`Total Price : $${totalPrice.toFixed(2)}`);

    // Task 13
    let avgPrice = totalPrice / data.length;
    console.log(`Average Price : $${avgPrice.toFixed(2)}`);

    // Task 14
    let highestRated = [...data].sort((a, b) => b.rating.rate - a.rating.rate)[0];
    console.log(`Title : ${highestRated.title}\nRating : ${highestRated.rating.rate}`);

    // Task 15
    let lowestRated = [...data].sort((a, b) => a.price - b.price)[0]; 
    console.log(`Title : ${lowestRated.title}\nRating : ${lowestRated.rating.rate}`);


    // ================= Advanced Level =================
    
    // Task 16
    let catCounts = data.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    console.log(catCounts);

    // Task 17
    let discounted = data.map(p => ({
      title: p.title,
      oldPrice: p.price,
      newPrice: (p.price * 0.9).toFixed(2)
    }));
    console.log(discounted);

    // Task 18
    let lowToHigh = [...data].sort((a, b) => a.price - b.price);
    console.log(lowToHigh);

    // Task 19
    let highToLow = [...data].sort((a, b) => b.price - a.price);
    console.log(highToLow);

    // Task 20
    console.log(data.some(p => p.price > 500));

    // Task 21
    console.log(data.every(p => p.rating.rate > 3));

    // Task 22
    let top5Costliest = highToLow.slice(0, 5);
    top5Costliest.forEach(p => console.log(p.title));

    // Task 23
    let top5Rated = [...data].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 5);
    top5Rated.forEach(p => console.log(p.title));

    // Task 24
    let groupedData = data.reduce((acc, p) => {
      (acc[p.category] = acc[p.category] || []).push(p);
      return acc;
    }, {});
    console.log(groupedData);

    // Task 25
    data.forEach(p => console.log(`Title : ${p.title}\nPrice : ₹${(p.price * 85).toFixed(2)}`));


    // ================= Real-Time Company Tasks =================
    
    // Task 26
    let amzFilter = data.filter(p => p.price < 500 && p.rating.rate > 4 && p.category === "electronics");
    console.log(amzFilter);

    // Task 27
    console.log(highestRated);

    // Task 28 & 29 & 30 combined into the Final Admin Report
    console.log(`
==============================
   AJAY B's ADMIN DASHBOARD
==============================

TOTAL PRODUCTS       : ${data.length}
TOTAL CATEGORIES     : ${categories.length}
TOTAL PRICE          : $${totalPrice.toFixed(2)}
AVERAGE PRICE        : $${avgPrice.toFixed(2)}

HIGHEST PRICE PRODUCT: ${highestPrice.title} ($${highestPrice.price})
LOWEST PRICE PRODUCT : ${lowestPrice.title} ($${lowestPrice.price})

BEST RATED PRODUCT   : ${highestRated.title} (${highestRated.rating.rate} Stars)
LOWEST RATED PRODUCT : ${lowestRated.title} (${lowestRated.rating.rate} Stars)

PRODUCTS ABOVE $100  : ${data.filter(p => p.price > 100).length}
PRODUCTS BELOW $50   : ${data.filter(p => p.price < 50).length}

CATEGORY COUNTS      : 
- Electronics        : ${catCounts["electronics"]}
- Jewelery           : ${catCounts["jewelery"]}
- Men's Clothing     : ${catCounts["men's clothing"]}
- Women's Clothing   : ${catCounts["women's clothing"]}

==============================
    `);

  } catch (error) {
    console.log("Error fetching API data:", error);
  }
}

// Execute the function
runFakeStoreTasks();