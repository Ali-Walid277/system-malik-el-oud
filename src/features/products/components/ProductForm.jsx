import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";

import { Input } from "../../../components/ui";

function ProductForm({ register, errors, image, onImageChange }) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState("");

  // Load Image Preview
  useEffect(() => {
    if (!image) return;

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result);
    };

    reader.readAsDataURL(image);

    return () => {
      reader.abort();
    };
  }, [image]);

  // Handle Image Selection
  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("من فضلك اختر ملف صورة");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("حجم الصورة يجب ألا يتجاوز 5 ميجابايت");
      event.target.value = "";
      return;
    }

    onImageChange(file);
  }

  // Remove Image
  function handleRemoveImage() {
    setPreview("");
    onImageChange(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-6">
      {/* Product Image */}
      <div>
        <label className="mb-3 block text-sm font-medium text-text-primary">
          صورة المنتج
        </label>

        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border bg-background p-5 sm:flex-row">
          {/* Image Preview */}
          <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface">
            {preview ? (
              <img
                src={preview}
                alt="معاينة صورة المنتج"
                className="h-full w-full object-cover"
              />
            ) : (
              <ImagePlus size={36} className="text-text-muted" />
            )}
          </div>

          {/* Image Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              اختيار صورة
            </button>

            {preview && (
              <button
                type="button"
                onClick={handleRemoveImage}
                className="flex items-center gap-2 rounded-lg border border-danger px-4 py-2.5 text-sm text-danger hover:bg-danger/10"
              >
                <X size={16} />
                حذف الصورة
              </button>
            )}

            <p className="w-full text-xs text-text-muted">
              PNG أو JPG أو WEBP - بحد أقصى 5 ميجابايت
            </p>
          </div>
        </div>
      </div>

      {/* Product Information */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Input
          label="اسم المنتج"
          placeholder="أدخل اسم المنتج"
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="كود المنتج"
          placeholder="أدخل كود المنتج"
          error={errors.code?.message}
          {...register("code")}
        />

        <Input
          label="التصنيف"
          placeholder="مثلا زيوت , برفان جاهز , مستحضرات تجميل..."
          error={errors.category?.message}
          {...register("category")}
        />

        <Input
          label="الشركة"
          placeholder="أدخل اسم الشركة"
          error={errors.brand?.message}
          {...register("brand")}
        />

        <Input
          label="سعر البيع"
          type="number"
          placeholder="أدخل سعر البيع"
          error={errors.sellingPrice?.message}
          {...register("sellingPrice")}
        />

        <Input
          label="سعر الشراء"
          type="number"
          placeholder="أدخل سعر الشراء"
          error={errors.purchasePrice?.message}
          {...register("purchasePrice")}
        />

        <Input
          label="الكمية"
          type="number"
          placeholder="أدخل الكمية"
          error={errors.quantity?.message}
          {...register("quantity")}
        />

        <Input
          label="الحد الأدنى للمخزون"
          type="number"
          placeholder="أدخل الحد الأدنى"
          error={errors.minStock?.message}
          {...register("minStock")}
        />
      </div>
    </div>
  );
}

export default ProductForm;
