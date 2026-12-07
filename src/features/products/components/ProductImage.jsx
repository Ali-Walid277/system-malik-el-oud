import { useEffect, useState } from "react";
import { ImagePlus } from "lucide-react";

function ProductImage({ image, alt = "صورة المنتج", className = "" }) {
  const [preview, setPreview] = useState("");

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

  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-lg border border-border bg-background ${className}`}
    >
      {image && preview ? (
        <img src={preview} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <ImagePlus size={22} className="text-text-muted" />
      )}
    </div>
  );
}

export default ProductImage;
