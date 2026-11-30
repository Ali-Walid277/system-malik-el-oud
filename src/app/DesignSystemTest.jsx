import { useState } from "react";
import { Plus, Package, Users, TrendingUp } from "lucide-react";

import useTheme from "../context/useTheme";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Badge from "../components/ui/Badge";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";

function DesignSystemTest() {
  const { theme, toggleTheme } = useTheme();

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Products state
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Khamrah",
      sku: "PRD-001",
      price: 1500,
      quantity: 25,
      status: "متاح",
    },
    {
      id: 2,
      name: "Sauvage",
      sku: "PRD-002",
      price: 2200,
      quantity: 0,
      status: "غير متاح",
    },
    {
      id: 3,
      name: "Oud Wood",
      sku: "PRD-003",
      price: 3500,
      quantity: 8,
      status: "متاح",
    },
    {
      id: 4,
      name: "Bleu de Chanel",
      sku: "PRD-004",
      price: 2800,
      quantity: 12,
      status: "متاح",
    },
    {
      id: 5,
      name: "La Vie Est Belle",
      sku: "PRD-005",
      price: 1900,
      quantity: 0,
      status: "غير متاح",
    },
    {
      id: 6,
      name: "Black Opium",
      sku: "PRD-006",
      price: 2400,
      quantity: 15,
      status: "متاح",
    },
    {
      id: 7,
      name: "Oud Satin Mood",
      sku: "PRD-007",
      price: 4200,
      quantity: 6,
      status: "متاح",
    },
    {
      id: 8,
      name: "Good Girl",
      sku: "PRD-008",
      price: 2100,
      quantity: 10,
      status: "متاح",
    },
  ]);

  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    quantity: "",
  });

  // Add product function
  function handleAddProduct() {
    if (
      !newProduct.name.trim() ||
      newProduct.price === "" ||
      newProduct.quantity === ""
    ) {
      alert("من فضلك أدخل جميع بيانات المنتج");
      return;
    }

    if (Number(newProduct.price) <= 0 || Number(newProduct.quantity) < 0) {
      alert("من فضلك أدخل سعرًا صحيحًا وكمية صحيحة");
      return;
    }

    const product = {
      id: Date.now(),
      name: newProduct.name.trim(),
      sku: `PRD-${String(products.length + 1).padStart(3, "0")}`,
      price: Number(newProduct.price),
      quantity: Number(newProduct.quantity),
      status: Number(newProduct.quantity) > 0 ? "متاح" : "غير متاح",
    };

    setProducts((currentProducts) => [...currentProducts, product]);

    setNewProduct({
      name: "",
      price: "",
      quantity: "",
    });

    setIsModalOpen(false);
  }

  // Table columns
  const columns = [
    {
      key: "name",
      label: "اسم المنتج",
    },
    {
      key: "sku",
      label: "SKU",
    },
    {
      key: "price",
      label: "السعر",
      render: (product) => `${product.price.toLocaleString()} EGP`,
    },
    {
      key: "quantity",
      label: "الكمية",
    },
    {
      key: "status",
      label: "الحالة",
      render: (product) => (
        <Badge variant={product.quantity > 0 ? "success" : "danger"}>
          {product.status}
        </Badge>
      ),
    },
    {
      key: "actions",
      label: "الإجراءات",
      render: () => (
        <Button size="sm" variant="outline">
          تعديل
        </Button>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background p-6 text-text-primary md:p-10">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">MALIK EL OUD</h1>

          <p className="mt-2 text-text-secondary">
            Design System Components Test
          </p>
        </div>

        <Button variant="outline" onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="إجمالي المنتجات">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold">{products.length}</p>
              <p className="mt-1 text-sm text-text-secondary">
                منتج في المخزون
              </p>
            </div>

            <Package size={30} className="text-primary" />
          </div>
        </Card>

        <Card title="إجمالي الموظفين">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold">18</p>
              <p className="mt-1 text-sm text-text-secondary">موظف</p>
            </div>

            <Users size={30} className="text-primary" />
          </div>
        </Card>

        <Card title="إجمالي المبيعات">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold">45,000 EGP</p>
              <p className="mt-1 text-sm text-success">
                <TrendingUp size={14} className="inline" /> 12% هذا الشهر
              </p>
            </div>

            <TrendingUp size={30} className="text-primary" />
          </div>
        </Card>
      </div>

      {/* Buttons */}
      <Card title="Buttons" className="mb-8">
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Danger</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
      </Card>

      {/* Inputs */}
      <Card title="Inputs" className="mb-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input label="اسم المنتج" placeholder="أدخل اسم المنتج" />

          <Input
            label="كلمة المرور"
            type="password"
            placeholder="أدخل كلمة المرور"
          />

          <Input label="السعر" type="number" placeholder="أدخل السعر" />

          <Input
            label="البريد الإلكتروني"
            type="email"
            placeholder="example@email.com"
            helperText="أدخل بريدك الإلكتروني"
          />
        </div>
      </Card>

      {/* Badges */}
      <Card title="Badges" className="mb-8">
        <div className="flex flex-wrap gap-3">
          <Badge variant="success">متاح</Badge>
          <Badge variant="danger">غير متاح</Badge>
          <Badge variant="warning">مخزون منخفض</Badge>
          <Badge variant="info">معلومات</Badge>
          <Badge variant="neutral">محايد</Badge>
          <Badge variant="primary">جديد</Badge>
        </div>
      </Card>

      {/* Products Table */}
      <Card
        title="Products Table"
        description="إدارة المنتجات التجريبية"
        className="mb-8"
        action={
          <Button size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} />
            إضافة منتج
          </Button>
        }
      >
        <Table
          columns={columns}
          data={products}
          searchable
          pageSize={5}
          searchPlaceholder="ابحث عن منتج أو SKU..."
          emptyMessage="لا توجد منتجات"
        />
      </Card>

      {/* Add Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="إضافة منتج جديد"
        description="أدخل بيانات المنتج لإضافته إلى المخزون"
        size="md"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleAddProduct();
          }}
        >
          <Input
            label="اسم المنتج"
            placeholder="مثلاً: Khamrah"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                name: e.target.value,
              })
            }
            required
          />

          <Input
            label="السعر"
            type="number"
            placeholder="أدخل السعر"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                price: e.target.value,
              })
            }
            min="0.01"
            step="0.01"
            required
          />

          <Input
            label="الكمية"
            type="number"
            placeholder="أدخل الكمية"
            value={newProduct.quantity}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                quantity: e.target.value,
              })
            }
            min="0"
            required
          />

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              إلغاء
            </Button>

            <Button type="submit">حفظ المنتج</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default DesignSystemTest;
