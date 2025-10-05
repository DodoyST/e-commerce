import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import Layout from "@/components/Layout";
import { formatIDR } from "@/lib/format";

const GET_HOME_DATA = gql`
  query GetHomeData {
    products {
      id
      name
      description
      price
      stock
      category {
        id
        name
      }
    }
    categories {
      id
      name
    }
  }
`;

type Product = {
  id: string;
  name: string;
  description?: string;
  price?: number | null;
  stock?: number | null;
  category?: { id: string; name?: string | null } | null;
};

type Products = {
  products: Product[];
  categories: { id: string; name?: string | null }[];
};

export default function Home() {
  const { data, error, loading } = useQuery<Products>(GET_HOME_DATA)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const filtered = useMemo(() => {
    const all = data?.products ?? [];
    if (!selectedCategory) return all;
    return all.filter((p) => p.category && p.category.id === selectedCategory);
  }, [data?.products, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil((filtered?.length ?? 0) / pageSize));
  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return (filtered ?? []).slice(start, start + pageSize);
  }, [filtered, page]);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <Layout>
      <div className="">
        <div className="mb-6">
          <h1 className="text-4xl font-extrabold mb-2">Welcome to E-Commerce</h1>
          <p className="text-gray-600">Browse categories and discover products.</p>
        </div>

        {/* Categories section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Categories</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              onClick={() => { setSelectedCategory(null); setPage(1); }}
              className={`flex-shrink-0 px-4 py-2 rounded-full border text-sm ${selectedCategory === null ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
            >
              All
            </button>
            {data?.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.id); setPage(1); }}
                className={`flex-shrink-0 px-4 py-2 rounded-full border text-sm ${selectedCategory === cat.id ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
              >
                {cat.name ?? "-"}
              </button>
            ))}
          </div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {pageItems.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition p-4 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  <Link href={`/product/${product.id}`}>{product.name}</Link>
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">{product.description}</p>

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <div>
                    <div className="text-xs">Category</div>
                    <div className="text-sm">
                      {product.category ? (
                        <Link href={`/category/${product.category.id}`} className="text-blue-600">{product.category.name ?? "-"}</Link>
                      ) : (
                        <span className="text-gray-400">Uncategorized</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs">Stock</div>
                    <div className={`text-sm font-medium ${product.stock && product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {product.stock != null ? product.stock : '-'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-lg font-bold">{formatIDR(product.price)}</div>
                <Link href={`/product/${product.id}`} className="ml-4 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">View</Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination controls */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="px-3 py-1 rounded border disabled:opacity-50"
          >
            Prev
          </button>

          <div className="text-sm text-gray-600">Page {page} of {totalPages}</div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="px-3 py-1 rounded border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </Layout>
  );
}
