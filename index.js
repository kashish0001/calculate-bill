
const items = [
  {
    id: "item1",
    itemName: "Butter Roti",
    rate: 20,
    taxes: [
      {
        name: "Service Charge",
        rate: 10,
        isInPercent: "Y"
      }
    ],
    category: {
      categoryId: "C2"
    }
  },
  {
    id: "item2",
    itemName: "Paneer Butter Masala",
    rate: 150,
    taxes: [
      {
        name: "GST",
        rate: 5,
        isInPercent: "Y"
      }
    ],
    category: {
      categoryId: "C1"
    }
  }
];


const categories = [
  {
    id: "C1",
    categoryName: "Platters",
    superCategory: {
      superCategoryName: "North Indian",
      id: "SC1"
    }
  },
  {
    id: "C2",
    categoryName: "Breads",
    superCategory: {
      superCategoryName: "North Indian",
      id: "SC2"
    }
  }
];


const bill = {
  id: "B1",
  billNumber: 1,
  opentime: "06 Nov 2020 14:19",
  customerName: "CodeQuotient",
  billItems: [
    {
      id: "item1",
      quantity: 4,
      discount: {
        rate: 5,
        isInPercent: "Y"
      }
    },
    {
      id: "item2",
      quantity: 2,
      discount: {
        rate: 10,
        isInPercent: "Y"
      }
    }
  ]
};

function generateBasicBill(bill, items) {
  return {
    id: bill.id,
    billNumber: bill.billNumber,
    opentime: bill.opentime,
    customerName: bill.customerName,
    billItems: bill.billItems.map(billItem => {
      const item = items.find(i => i.id === billItem.id);
      return {
        id: billItem.id,
        name: item ? item.itemName : "Unknown Item",
        quantity: billItem.quantity
      };
    })
  };
}

function generateFullBill(bill, items, categories) {
  let totalAmount = 0;

  const detailedBillItems = bill.billItems.map(billItem => {
    const item = items.find(i => i.id === billItem.id);
    if (!item) return null;

    const itemRate = item.rate;
    const quantity = billItem.quantity;

    let discountedPricePerItem = itemRate;
    if (billItem.discount) {
      const { rate, isInPercent } = billItem.discount;
      if (isInPercent === 'Y') {
        discountedPricePerItem -= (rate / 100) * itemRate;
      } else {
        discountedPricePerItem -= rate;
      }
    }

    let amount = discountedPricePerItem * quantity;

    if (item.taxes && item.taxes.length > 0) {
      item.taxes.forEach(tax => {
        if (tax.isInPercent === 'Y') {
          amount += (tax.rate / 100) * (discountedPricePerItem * quantity);
        } else {
          amount += tax.rate * quantity;
        }
      });
    }

    totalAmount += amount;

    const category = categories.find(c => c.id === item.category.categoryId);

    return {
      id: item.id,
      name: item.itemName,
      quantity: quantity,
      discount: billItem.discount,
      taxes: item.taxes || [],
      amount: parseFloat(amount.toFixed(2)),
      superCategoryName: category?.superCategory?.superCategoryName || '',
      categoryName: category?.categoryName || ''
    };
  }).filter(Boolean);

  return {
    id: bill.id,
    billNumber: bill.billNumber,
    opentime: bill.opentime,
    customerName: bill.customerName,
    billItems: detailedBillItems,
    totalAmount: parseFloat(totalAmount.toFixed(2))
  };
}

console.log("===== Task 1: Basic Bill =====");
console.log(JSON.stringify(generateBasicBill(bill, items), null, 2));

console.log("\n===== Task 2: Full Bill =====");
console.log(JSON.stringify(generateFullBill(bill, items, categories), null, 2));


