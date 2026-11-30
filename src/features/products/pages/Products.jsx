import { useState } from "react";
import {
  Package,
  Layers,
  Tags,
  AlertTriangle,
  Plus,
  Filter,
} from "lucide-react";

import { Modal, Button, Card } from "../../../components/ui";
import ProductForm from "../components/ProductForm";
import ProductsTable from "../components/ProductsTable";
import ProductDetails from "../components/ProductDetails";
import ProductFilters from "../components/ProductFilters";
import exportProducts from "../utils/exportProducts";
import { Download } from "lucide-react";

const initialFormData = {
  name: "",
  code: "",
  category: "",
  brand: "",
  sellingPrice: "",
  purchasePrice: "",
  quantity: "",
  minStock: "",
};

function Products() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    stock: "",
  });

  // Statistics
  const totalProducts = products.length;

  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  const brands = [
    ...new Set(products.map((product) => product.brand).filter(Boolean)),
  ];

  const totalCategories = new Set(
    products
      .map((product) => product.category.trim().toLowerCase())
      .filter(Boolean),
  ).size;

  const totalBrands = new Set(
    products
      .map((product) => product.brand.trim().toLowerCase())
      .filter(Boolean),
  ).size;

  const lowStockProducts = products.filter(
    (product) => product.quantity <= product.minStock,
  ).length;

  const statistics = [
    {
      title: "إجمالي المنتجات",
      icon: Package,
      value: totalProducts,
    },
    {
      title: "التصنيفات",
      icon: Layers,
      value: totalCategories,
    },
    {
      title: "العلامات التجارية",
      icon: Tags,
      value: totalBrands,
    },
    {
      title: "منتجات منخفضة المخزون",
      icon: AlertTriangle,
      value: lowStockProducts,
    },
  ];

  // Handle Input Changes
  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Reset Form
  function resetForm() {
    setFormData(initialFormData);
    setEditingProduct(null);
  }

  // Open Modal
  function handleOpenModal() {
    resetForm();
    setIsModalOpen(true);
  }

  // Close Modal
  function handleCloseModal() {
    setIsModalOpen(false);
    resetForm();
  }

  // Save Product
  function handleSaveProduct() {
    if (
      !formData.name.trim() ||
      !formData.code.trim() ||
      !formData.sellingPrice
    ) {
      alert("من فضلك أدخل اسم المنتج والكود وسعر البيع");
      return;
    }

    // Check Duplicate Product Code
    const isCodeExists = products.some(
      (product) =>
        product.code.trim().toLowerCase() ===
          formData.code.trim().toLowerCase() &&
        product.id !== editingProduct?.id,
    );

    if (isCodeExists) {
      alert("كود المنتج مستخدم بالفعل، من فضلك أدخل كودًا آخر");
      return;
    }

    const productData = {
      ...formData,
      name: formData.name.trim(),
      code: formData.code.trim(),
      category: formData.category.trim(),
      brand: formData.brand.trim(),
      sellingPrice: Number(formData.sellingPrice),
      purchasePrice: Number(formData.purchasePrice),
      quantity: Number(formData.quantity),
      minStock: Number(formData.minStock),
    };

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...productData }
            : product,
        ),
      );
    } else {
      setProducts((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...productData,
        },
      ]);
    }

    handleCloseModal();
  }

  // Delete Product
  function handleDeleteProduct() {
    if (!deletingProduct) return;

    setProducts((prev) =>
      prev.filter((product) => product.id !== deletingProduct.id),
    );

    setDeletingProduct(null);
  }

  // Edit Product
  function handleEditProduct(product) {
    setEditingProduct(product);

    setFormData({
      name: product.name,
      code: product.code,
      category: product.category,
      brand: product.brand,
      sellingPrice: String(product.sellingPrice),
      purchasePrice: String(product.purchasePrice),
      quantity: String(product.quantity),
      minStock: String(product.minStock),
    });

    setIsModalOpen(true);
  }

  function handleViewProduct(product) {
    setSelectedProduct(product);
  }

  function handleFilterChange(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleResetFilters() {
    setFilters({
      category: "",
      brand: "",
      stock: "",
    });
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      !filters.category || product.category === filters.category;

    const matchesBrand = !filters.brand || product.brand === filters.brand;

    const matchesStock =
      !filters.stock ||
      (filters.stock === "low"
        ? product.quantity <= product.minStock
        : product.quantity > product.minStock);

    return matchesCategory && matchesBrand && matchesStock;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">المنتجات</h1>

          <p className="mt-1 text-sm text-text-secondary">
            إدارة منتجات وعطور المتجر
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => exportProducts(products)}>
            <Download size={18} />
            تصدير المنتجات
          </Button>

          <Button onClick={handleOpenModal}>
            <Plus size={18} />
            إضافة منتج
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-surface p-5 shadow-card"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-text-secondary">
                  {item.title}
                </p>

                <Icon size={22} className="text-primary" />
              </div>

              <p className="mt-4 text-2xl font-bold text-text-primary">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Products Table */}
      <Card title="قائمة المنتجات">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Button variant="outline">
            <Filter size={18} />
            تصفية
          </Button>
        </div>

        <div className="mb-6">
          <ProductFilters
            categories={categories}
            brands={brands}
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>

        <ProductsTable
          products={filteredProducts}
          onDelete={setDeletingProduct}
          onEdit={handleEditProduct}
          onView={handleViewProduct}
        />
      </Card>

      {/* Add / Edit Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingProduct ? "تعديل المنتج" : "إضافة منتج جديد"}
        description="أدخل بيانات المنتج"
        size="xl"
      >
        <ProductForm formData={formData} onChange={handleInputChange} />

        <div className="mt-6 flex justify-end gap-3 border-t border-border pt-5">
          <Button variant="outline" onClick={handleCloseModal}>
            إلغاء
          </Button>

          <Button onClick={handleSaveProduct}>
            {editingProduct ? "حفظ التعديلات" : "حفظ المنتج"}
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        title="تفاصيل المنتج"
        description="عرض جميع بيانات المنتج"
        size="xl"
      >
        <ProductDetails product={selectedProduct} />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingProduct}
        onClose={() => setDeletingProduct(null)}
        title="تأكيد حذف المنتج"
        description="هل أنت متأكد من حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء."
        size="sm"
      >
        <div className="rounded-lg border border-border bg-background p-4">
          <p className="font-semibold text-text-primary">
            {deletingProduct?.name}
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            كود المنتج: {deletingProduct?.code}
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeletingProduct(null)}>
            إلغاء
          </Button>

          <Button variant="danger" onClick={handleDeleteProduct}>
            تأكيد الحذف
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default Products;
