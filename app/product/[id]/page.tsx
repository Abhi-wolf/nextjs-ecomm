import ProductDisplayPage from "@/app/pages/ProductDisplayPage";

export default function productDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <ProductDisplayPage params={params} />;
}
