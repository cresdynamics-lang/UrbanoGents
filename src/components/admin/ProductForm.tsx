"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveProduct } from "@/lib/admin-actions";
import Image from "next/image";

type Category = { id: string; name: string };
type Variant = {
  size: string;
  colorName: string;
  colorHex: string;
  stockQty: number;
};

export function ProductForm({
  categories,
  initial,
}: {
  categories: Category[];
  initial?: {
    id: string;
    name: string;
    description: string;
    fabricCare: string;
    price: number;
    salePrice: number | null;
    isNewArrival: boolean;
    isBestSeller: boolean;
    active: boolean;
    categoryIds: string[];
    images: string[];
    variants: Variant[];
  };
}) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [fabricCare, setFabricCare] = useState(initial?.fabricCare || "");
  const [price, setPrice] = useState(String(initial?.price ?? ""));
  const [salePrice, setSalePrice] = useState(
    initial?.salePrice != null ? String(initial.salePrice) : ""
  );
  const [categoryIds, setCategoryIds] = useState<string[]>(
    initial?.categoryIds || []
  );
  const [isNewArrival, setIsNewArrival] = useState(initial?.isNewArrival || false);
  const [isBestSeller, setIsBestSeller] = useState(initial?.isBestSeller || false);
  const [active, setActive] = useState(initial?.active ?? true);
  const [images, setImages] = useState<string[]>(initial?.images || []);
  const [variants, setVariants] = useState<Variant[]>(
    initial?.variants?.length
      ? initial.variants
      : [{ size: "M", colorName: "Black", colorHex: "#0B0B0C", stockQty: 10 }]
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function toggleCategory(id: string) {
    setCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function uploadFile(file: File): Promise<string> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Upload failed");
    return data.url as string;
  }

  /** images[0] = main, images[1] = shop-card hover, images[2+] = extra angles */
  function setMainImage(url: string) {
    setImages((imgs) => {
      if (imgs.length === 0) return [url];
      const next = [...imgs];
      next[0] = url;
      return next;
    });
  }

  function setHoverImage(url: string) {
    setImages((imgs) => {
      if (imgs.length === 0) return [url, url];
      if (imgs.length === 1) return [imgs[0], url];
      const next = [...imgs];
      next[1] = url;
      return next;
    });
  }

  function removeHoverImage() {
    setImages((imgs) => {
      if (imgs.length < 2) return imgs;
      return [imgs[0], ...imgs.slice(2)];
    });
  }

  function addAngleImage(url: string) {
    setImages((imgs) => [...imgs, url]);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const id = await saveProduct({
        id: initial?.id,
        name,
        description,
        fabricCare,
        price: Number(price),
        salePrice: salePrice ? Number(salePrice) : null,
        categoryIds,
        isNewArrival,
        isBestSeller,
        active,
        images,
        variants,
      });
      router.push(`/admin/products/${id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8 max-w-3xl">
      <div className="bg-white border border-black/5 p-5 space-y-4">
        <label className="block">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Product name
          </span>
          <input
            required
            className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Description
          </span>
          <textarea
            className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm min-h-28"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Fabric & Care
          </span>
          <textarea
            className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm min-h-20"
            value={fabricCare}
            onChange={(e) => setFabricCare(e.target.value)}
          />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Price (KES)
            </span>
            <input
              required
              type="number"
              min="0"
              className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Sale price (optional)
            </span>
            <input
              type="number"
              min="0"
              className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm"
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="bg-white border border-black/5 p-5">
        <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
          Categories
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <label
              key={c.id}
              className={`px-3 py-1.5 text-sm border cursor-pointer ${
                categoryIds.includes(c.id)
                  ? "border-[var(--color-accent-camel)] bg-[var(--color-bg-offwhite)]"
                  : "border-black/15"
              }`}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={categoryIds.includes(c.id)}
                onChange={() => toggleCategory(c.id)}
              />
              {c.name}
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white border border-black/5 p-5 space-y-3">
        <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          Flags
        </p>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isNewArrival}
            onChange={(e) => setIsNewArrival(e.target.checked)}
          />
          New Arrival
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isBestSeller}
            onChange={(e) => setIsBestSeller(e.target.checked)}
          />
          Best Seller
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />
          Active
        </label>
      </div>

      <div className="bg-white border border-black/5 p-5 space-y-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Product photos
          </p>
          <p className="mt-1 text-xs text-[var(--color-text-muted)]">
            Set a main photo and a hover photo (second image shows on shop-grid hover,
            like Beach Prints). Extra angles appear under the large image on the product
            page. Same set for every colour — no per-colour uploads.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Main */}
          <div className="space-y-2">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase">
              Main display
            </p>
            <p className="text-[11px] text-[var(--color-text-muted)]">
              Default shop card + product page hero
            </p>
            {images[0] ? (
              <div className="relative w-full aspect-[4/5] max-w-xs bg-[var(--color-bg-offwhite)] border border-black/10 overflow-hidden">
                <Image
                  src={images[0]}
                  alt="Main product display"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
                <span className="absolute top-2 left-2 bg-black text-white text-[10px] tracking-wider uppercase px-2 py-0.5">
                  Main
                </span>
                <button
                  type="button"
                  className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5"
                  onClick={() =>
                    setImages((imgs) => (imgs.length <= 1 ? [] : imgs.slice(1)))
                  }
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="aspect-[4/5] max-w-xs border border-dashed border-black/20 bg-[var(--color-bg-offwhite)] flex items-center justify-center px-4 text-center">
                <p className="text-xs text-[var(--color-sale-red)]">
                  Required — upload main photo
                </p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="block w-full text-xs"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  setMainImage(await uploadFile(file));
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Upload failed");
                }
                e.target.value = "";
              }}
            />
          </div>

          {/* Hover — dedicated slot */}
          <div className="space-y-2">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase">
              Hover image
            </p>
            <p className="text-[11px] text-[var(--color-text-muted)]">
              Alternate angle shown when shoppers hover the product card
            </p>
            {images[1] ? (
              <div className="relative w-full aspect-[4/5] max-w-xs bg-[var(--color-bg-offwhite)] border border-[var(--color-accent-camel)]/40 overflow-hidden">
                <Image
                  src={images[1]}
                  alt="Hover product image"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
                <span className="absolute top-2 left-2 bg-[var(--color-accent-camel)] text-white text-[10px] tracking-wider uppercase px-2 py-0.5">
                  On hover
                </span>
                <button
                  type="button"
                  className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5"
                  onClick={removeHoverImage}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="aspect-[4/5] max-w-xs border border-dashed border-[var(--color-accent-camel)]/50 bg-[var(--color-bg-offwhite)] flex items-center justify-center px-4 text-center">
                <p className="text-xs text-[var(--color-text-muted)]">
                  Recommended — second look for shop grid hover
                </p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="block w-full text-xs"
              disabled={!images[0]}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  setHoverImage(await uploadFile(file));
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Upload failed");
                }
                e.target.value = "";
              }}
            />
            {!images[0] && (
              <p className="text-[11px] text-[var(--color-text-muted)]">
                Add a main photo first, then set the hover image.
              </p>
            )}
          </div>
        </div>

        {/* Extra angles */}
        <div>
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase mb-2">
            Extra angle views
            {images.length > 2 ? (
              <span className="font-normal text-[var(--color-text-muted)] normal-case tracking-normal ml-2">
                ({images.length - 2})
              </span>
            ) : null}
          </p>
          <p className="text-[11px] text-[var(--color-text-muted)] mb-3">
            Optional side / back / detail shots for the product page gallery strip.
          </p>
          {images.length > 2 ? (
            <ul className="space-y-2">
              {images.slice(2).map((url, offset) => {
                const i = offset + 2;
                return (
                  <li
                    key={`${url}-${i}`}
                    className="flex items-center gap-3 border border-black/10 p-2"
                  >
                    <div className="relative h-16 w-14 shrink-0 bg-[var(--color-bg-offwhite)]">
                      <Image src={url} alt="" fill className="object-cover" sizes="56px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium">Angle {offset + 1}</p>
                      <p className="text-[11px] text-[var(--color-text-muted)] truncate">
                        Gallery position {i + 1}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 shrink-0">
                      <button
                        type="button"
                        className="px-2 py-1 text-[11px] border border-black/15 hover:border-black"
                        disabled={i <= 2}
                        onClick={() =>
                          setImages((imgs) => {
                            if (i <= 2) return imgs;
                            const next = [...imgs];
                            [next[i - 1], next[i]] = [next[i], next[i - 1]];
                            return next;
                          })
                        }
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="px-2 py-1 text-[11px] border border-black/15 hover:border-black"
                        disabled={i >= images.length - 1}
                        onClick={() =>
                          setImages((imgs) => {
                            if (i >= imgs.length - 1) return imgs;
                            const next = [...imgs];
                            [next[i], next[i + 1]] = [next[i + 1], next[i]];
                            return next;
                          })
                        }
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="px-2 py-1 text-[11px] border border-[var(--color-accent-camel)] text-[var(--color-accent-camel)]"
                        onClick={() =>
                          setImages((imgs) => {
                            const next = [...imgs];
                            const [picked] = next.splice(i, 1);
                            if (next.length === 0) return [picked];
                            if (next.length === 1) return [next[0], picked];
                            return [next[0], picked, ...next.slice(1)];
                          })
                        }
                      >
                        Set hover
                      </button>
                      <button
                        type="button"
                        className="px-2 py-1 text-[11px] border border-black/15"
                        onClick={() =>
                          setImages((imgs) => {
                            const next = [...imgs];
                            const [picked] = next.splice(i, 1);
                            return [picked, ...next];
                          })
                        }
                      >
                        Set main
                      </button>
                      <button
                        type="button"
                        className="px-2 py-1 text-[11px] text-[var(--color-sale-red)]"
                        onClick={() =>
                          setImages((imgs) => imgs.filter((_, idx) => idx !== i))
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-xs text-[var(--color-text-muted)]">
              No extra angles yet. Upload below if you want more gallery photos.
            </p>
          )}
        </div>

        <div className="border-t border-black/8 pt-4 space-y-2">
          <p className="text-xs text-[var(--color-text-muted)]">
            Add extra angle (or paste URL)
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                if (!images[0]) setMainImage(await uploadFile(file));
                else if (!images[1]) setHoverImage(await uploadFile(file));
                else addAngleImage(await uploadFile(file));
              } catch (err) {
                setError(err instanceof Error ? err.message : "Upload failed");
              }
              e.target.value = "";
            }}
          />
          <div className="flex gap-2 mt-1">
            <input
              id="img-url"
              className="flex-1 border border-black/15 px-3 py-2 text-sm"
              placeholder="Or paste image URL…"
            />
            <button
              type="button"
              className="px-3 py-2 text-sm border border-black/15"
              onClick={() => {
                const el = document.getElementById("img-url") as HTMLInputElement;
                if (!el?.value) return;
                const url = el.value.trim();
                if (!images[0]) setMainImage(url);
                else if (!images[1]) setHoverImage(url);
                else addAngleImage(url);
                el.value = "";
              }}
            >
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-black/5 p-5">
        <div className="flex justify-between items-center mb-3">
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Variants (size × color × stock)
          </p>
          <button
            type="button"
            className="text-sm text-[var(--color-accent-camel)]"
            onClick={() =>
              setVariants((v) => [
                ...v,
                { size: "M", colorName: "Black", colorHex: "#0B0B0C", stockQty: 0 },
              ])
            }
          >
            + Add variant
          </button>
        </div>
        <div className="space-y-3">
          {variants.map((v, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-5 gap-2">
              <input
                className="border border-black/15 px-2 py-2 text-sm"
                placeholder="Size"
                value={v.size}
                onChange={(e) => {
                  const next = [...variants];
                  next[i] = { ...v, size: e.target.value };
                  setVariants(next);
                }}
              />
              <input
                className="border border-black/15 px-2 py-2 text-sm"
                placeholder="Color name"
                value={v.colorName}
                onChange={(e) => {
                  const next = [...variants];
                  next[i] = { ...v, colorName: e.target.value };
                  setVariants(next);
                }}
              />
              <input
                className="border border-black/15 px-2 py-2 text-sm"
                placeholder="#hex"
                value={v.colorHex}
                onChange={(e) => {
                  const next = [...variants];
                  next[i] = { ...v, colorHex: e.target.value };
                  setVariants(next);
                }}
              />
              <input
                type="number"
                className="border border-black/15 px-2 py-2 text-sm"
                placeholder="Stock"
                value={v.stockQty}
                onChange={(e) => {
                  const next = [...variants];
                  next[i] = { ...v, stockQty: Number(e.target.value) };
                  setVariants(next);
                }}
              />
              <button
                type="button"
                className="text-sm text-[var(--color-sale-red)]"
                onClick={() => setVariants((list) => list.filter((_, idx) => idx !== i))}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-[var(--color-sale-red)]">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="btn-camel px-8 py-3 text-sm font-semibold disabled:opacity-50"
      >
        {saving ? "Saving…" : "Save product"}
      </button>
    </form>
  );
}
