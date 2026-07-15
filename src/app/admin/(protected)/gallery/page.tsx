import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MediaImage } from "@/components/ui/media-image";
import { requireAdmin } from "@/features/admin/auth";
import { ConfirmSubmitButton } from "@/features/admin/confirm-submit-button";
import {
  deleteGalleryCategory,
  deleteGalleryImage,
} from "@/features/admin/gallery/actions";
import {
  CategoryForm,
  GalleryUploadForm,
} from "@/features/admin/gallery/gallery-forms";
import { AdminPageHeader, EmptyState } from "@/features/admin/ui";

const BUCKET = "gallery";

export default async function AdminGalleryPage() {
  const { supabase } = await requireAdmin();

  const [{ data: categories }, { data: images }] = await Promise.all([
    supabase
      .from("gallery_categories")
      .select("id, slug, name, description")
      .order("sort_order"),
    supabase
      .from("gallery_images")
      .select(
        "id, storage_path, alt, caption, width, height, gallery_categories (name)",
      )
      .order("sort_order"),
  ]);

  const publicUrl = (path: string) =>
    supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Categories organize the public archive; images upload straight to Supabase Storage."
      />

      <div className="grid gap-8 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <section aria-label="Categories" className="space-y-4">
          <h2 className="technical-label">Categories</h2>
          {categories && categories.length > 0 ? (
            <Card>
              <ul className="divide-y divide-line">
                {categories.map((category) => (
                  <li
                    key={category.id}
                    className="flex items-center gap-3 px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {category.name}
                      </p>
                      <p className="truncate font-mono text-xs text-ink-muted">
                        /{category.slug}
                      </p>
                    </div>
                    <form action={deleteGalleryCategory}>
                      <input type="hidden" name="id" value={category.id} />
                      <ConfirmSubmitButton confirmMessage="Delete this category? Its images stay, uncategorized.">
                        Delete
                      </ConfirmSubmitButton>
                    </form>
                  </li>
                ))}
              </ul>
            </Card>
          ) : (
            <EmptyState>No categories yet.</EmptyState>
          )}
          <Card className="p-5">
            <CategoryForm />
          </Card>
        </section>

        <section aria-label="Images" className="space-y-4">
          <h2 className="technical-label">Images</h2>
          {images && images.length > 0 ? (
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((image) => {
                const category = image.gallery_categories as unknown as {
                  name: string;
                } | null;
                return (
                  <li key={image.id}>
                    <Card className="overflow-hidden">
                      <MediaImage
                        src={publicUrl(image.storage_path)}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 1024px) 20vw, 45vw"
                        className="aspect-[4/3] w-full border-b border-line object-cover"
                      />
                      <div className="flex items-center justify-between gap-2 p-2.5">
                        <Badge className="min-w-0 truncate">
                          {category?.name ?? "Uncategorized"}
                        </Badge>
                        <form action={deleteGalleryImage}>
                          <input type="hidden" name="id" value={image.id} />
                          <ConfirmSubmitButton confirmMessage="Delete this image? The file is removed from storage.">
                            Delete
                          </ConfirmSubmitButton>
                        </form>
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState>No images yet — upload the first one below.</EmptyState>
          )}
          <Card className="max-w-xl p-5">
            <GalleryUploadForm categories={categories ?? []} />
          </Card>
        </section>
      </div>
    </>
  );
}
