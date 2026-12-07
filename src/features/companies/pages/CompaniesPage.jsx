import { useState } from "react";
import { Plus, Building2 } from "lucide-react";

import { Button } from "../../../components/ui";
import CompaniesTable from "../components/CompaniesTable";
import CompanyModal from "../components/CompanyModal";

function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);

  function handleOpenAdd() {
    setEditingCompany(null);
    setIsModalOpen(true);
  }

  function handleOpenEdit(company) {
    setEditingCompany(company);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingCompany(null);
  }

  function handleSaveCompany(companyData) {
    if (editingCompany) {
      setCompanies((prev) =>
        prev.map((company) =>
          company.id === editingCompany.id
            ? {
                ...company,
                ...companyData,
                image:
                  companyData.image instanceof File
                    ? URL.createObjectURL(companyData.image)
                    : companyData.image,
              }
            : company,
        ),
      );
    } else {
      const newCompany = {
        id: crypto.randomUUID(),
        ...companyData,
        image:
          companyData.image instanceof File
            ? URL.createObjectURL(companyData.image)
            : companyData.image,
      };

      setCompanies((prev) => [...prev, newCompany]);
    }

    handleCloseModal();
  }

  function handleDeleteCompany(company) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف شركة ${company.name}؟`,
    );

    if (!confirmed) return;

    setCompanies((prev) => prev.filter((item) => item.id !== company.id));
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">الشركات</h1>

          <p className="mt-2 text-sm text-text-secondary">
            إدارة الشركات والعلامات التجارية.
          </p>
        </div>

        <Button onClick={handleOpenAdd}>
          <Plus size={18} />
          إضافة شركة جديدة
        </Button>
      </div>

      {/* Companies Table */}
      <div className="rounded-xl border border-border bg-surface p-4 shadow-card sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Building2 size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-text-primary">قائمة الشركات</h2>

            <p className="text-sm text-text-secondary">
              {companies.length} شركة
            </p>
          </div>
        </div>

        <CompaniesTable
          companies={companies}
          onEdit={handleOpenEdit}
          onDelete={handleDeleteCompany}
        />
      </div>

      {/* Add / Edit Modal */}
      <CompanyModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveCompany}
        company={editingCompany}
      />
    </div>
  );
}

export default CompaniesPage;
