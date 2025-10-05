import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useRouter } from "next/router";
import Link from "next/link";
import apolloClient from "@/lib/apollo";
import Layout from "@/components/Layout";
import { formatIDR } from "@/lib/format";

const GET_PRODUCT_BY_ID = gql`
  query GetProductById($id: String!) {
    productById(id: $id) {
      id
      name
      description
      price
      stock
      category_id
    }
  }
`;

type Product = {
  id: string;
  name: string;
  description?: string;
  price?: number;
  stock?: number;
  category_id?: string;
};

export default function ProductPage() {
  const router = useRouter();
  const { id } = router.query;
  const productId = Array.isArray(id) ? id[0] : id;

  const { data, loading, error } = useQuery<{ productById: Product }>(GET_PRODUCT_BY_ID, {
    variables: { id: productId },
    skip: !productId,
    client: apolloClient,
  });

  if (!productId) return <p>Loading...</p>;
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const product = data?.productById;

  return (
    <Layout>
      <div className="max-w-3xl">
        <div className="mb-4">
          <h1 className="text-3xl font-bold">{product?.name ?? "Product"}</h1>
          <p className="mt-2"><Link href="/">Back to home</Link></p>
        </div>

        <section>
          <p className="text-gray-700 mb-4">{product?.description}</p>
          <div className="mb-2">Price: <span className="font-semibold">{formatIDR(product?.price)}</span></div>
          <div className="mb-4">Stock: <span className="font-semibold">{product?.stock ?? "-"}</span></div>

          {product?.category_id && (
            <p>
              Category: <Link href={`/category/${product.category_id}`}>View category</Link>
            </p>
          )}
        </section>
      </div>
    </Layout>
  );
}
