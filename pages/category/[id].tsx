import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useRouter } from "next/router";
import Link from "next/link";
import apolloClient from "@/lib/apollo";
import Layout from "@/components/Layout";
import { formatIDR } from "@/lib/format";

const GET_CATEGORY_BY_ID = gql`
  query GetCategoryById($id: String!) {
    categoryById(id: $id) {
      id
      name
      created_at
      updated_at
    }
  }
`;

const GET_PRODUCTS_BY_CATEGORY = gql`
  query GetProductsByCategory($category_id: String!) {
    productByCategory(category_id: $category_id) {
      id
      name
      description
      price
    }
  }
`;

type Category = {
  id: string;
  name: string;
  created_at?: string;
  updated_at?: string;
};

type Product = {
  id: string;
  name: string;
  description?: string;
  price?: number;
};

export default function CategoryPage() {
  const router = useRouter();
  const { id } = router.query;
  const categoryId = Array.isArray(id) ? id[0] : id;

  const { data: catData, loading: catLoading, error: catError } = useQuery<{ categoryById: Category }>(
    GET_CATEGORY_BY_ID,
    {
      variables: { id: categoryId },
      skip: !categoryId,
      client: apolloClient,
    }
  );

  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
  } = useQuery<{ productByCategory: Product[] }>(GET_PRODUCTS_BY_CATEGORY, {
    variables: { category_id: categoryId },
    skip: !categoryId,
    client: apolloClient,
  });

  if (!categoryId) return <p>Loading...</p>;
  if (catLoading || productsLoading) return <p>Loading...</p>;
  if (catError) return <p>Error: {catError.message}</p>;
  if (productsError) return <p>Error: {productsError.message}</p>;

  const category = catData?.categoryById;

  return (
    <Layout>
      <div>
        <div className="mb-4">
          <h1 className="text-3xl font-bold">Category: {category?.name ?? "-"}</h1>
          <p className="mt-2"><Link href="/">Back to home</Link></p>
        </div>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {productsData?.productByCategory.length ? (
              productsData.productByCategory.map((p) => (
                <div key={p.id} className="bg-white rounded-lg p-4 shadow-sm">
                  <h3 className="text-lg font-medium mb-1">
                    <Link href={`/product/${p.id}`}>{p.name}</Link>
                  </h3>
                  <p className="text-gray-600 mb-2">{p.description}</p>
                  <div className="font-bold">{formatIDR(p.price)}</div>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No products found for this category.</p>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}
