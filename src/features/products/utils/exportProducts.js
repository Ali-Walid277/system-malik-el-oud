function exportProducts(products) {
  if (!products.length) {
    alert("لا توجد منتجات لتصديرها");
    return;
  }

  const headers = [
    "اسم المنتج",
    "كود المنتج",
    "التصنيف",
    "العلامة التجارية",
    "سعر البيع",
    "سعر الشراء",
    "الكمية",
    "الحد الأدنى للمخزون",
  ];

  const rows = products.map((product) => [
    product.name,
    product.code,
    product.category,
    product.brand,
    product.sellingPrice,
    product.purchasePrice,
    product.quantity,
    product.minStock,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "malik-el-oud-products.csv";
  link.click();

  URL.revokeObjectURL(url);
}

export default exportProducts;
