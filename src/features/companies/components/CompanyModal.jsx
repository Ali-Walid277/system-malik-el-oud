import { useState } from "react";
import { ImagePlus, Upload, Trash2 } from "lucide-react";
import { Modal, Button } from "../../../components/ui";

function CompanyModal({ isOpen, onClose, onSave, company = null }) {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={company ? "تعديل الشركة" : "إضافة شركة جديدة"}
    >
      <CompanyForm
        key={company?.id || "new-company"}
        company={company}
        onSave={onSave}
        onClose={onClose}
      />
    </Modal>
  );
}

function CompanyForm({ company, onSave, onClose }) {
  const [name, setName] = useState(company?.name || "");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(company?.image || "");

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("من فضلك اختر ملف صورة صالح");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("حجم الصورة يجب ألا يتجاوز 5 ميجابايت");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleRemoveImage() {
    setImage(null);
    setPreview("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      image: image || (preview ? company?.image || null : null),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Company Image */}
      <div>
        <label className="mb-2 block text-sm font-medium text-text-primary">
          صورة الشركة (اختياري)
        </label>

        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
            {preview ? (
              <img
                src={preview}
                alt="صورة الشركة"
                className="h-full w-full object-cover"
              />
            ) : (
              <ImagePlus size={25} className="text-text-muted" />
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-primary transition hover:bg-background">
              <Upload size={16} />
              اختيار صورة
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {preview && (
              <button
                type="button"
                onClick={handleRemoveImage}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-danger transition hover:bg-danger/10"
              >
                <Trash2 size={16} />
                حذف الصورة
              </button>
            )}
          </div>
        </div>

        <p className="mt-2 text-xs text-text-muted">
          الحد الأقصى لحجم الصورة 5 ميجابايت.
        </p>
      </div>

      {/* Company Name */}
      <div>
        <label
          htmlFor="company-name"
          className="mb-2 block text-sm font-medium text-text-primary"
        >
          اسم الشركة
        </label>

        <input
          id="company-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="أدخل اسم الشركة"
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button variant="secondary" type="button" onClick={onClose}>
          إلغاء
        </Button>

        <Button type="submit">
          {company ? "حفظ التعديلات" : "إضافة الشركة"}
        </Button>
      </div>
    </form>
  );
}

export default CompanyModal;
