import { getDemoProducts } from "@/lib/firebase/seed-data";
import ProductDetail from "@/components/products/ProductDetail";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const products = getDemoProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const { getDemoProductBySlug } = await import("@/lib/firebase/seed-data");
  const product = getDemoProductBySlug(slug);

  if (!product) {
    return { title: "Produs negăsit | NostraPizza" };
  }

  return {
    title: `${product.name} | NostraPizza`,
    description: product.description,
    openGraph: {
      title: `${product.name} | NostraPizza`,
      description: product.description,
      images: [product.imageUrl],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}
