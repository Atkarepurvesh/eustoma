import React from "react";
import {
  useListProducts,
  getListProductsQueryKey,
  useListCategories,
  getListCategoriesQueryKey,
} from "@workspace/api-client-react";

import { Download, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Catalogue() {
  const { data: categories } = useListCategories({
    query: {
      queryKey: getListCategoriesQueryKey(),
    },
  });

  // Fetch a large number to show full catalogue on one page
  const { data: productData, isLoading } = useListProducts(
    { limit: 1000 },
    {
      query: {
        queryKey: getListProductsQueryKey({
          limit: 1000,
        }),
      },
    }
  );

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-gray-500 font-medium">
            Loading Product Catalogue...
          </p>
        </div>
      </div>
    );
  }

  // Group products by category
  const groupedProducts =
    categories?.reduce((acc, cat) => {
      acc[cat.name] =
        productData?.products?.filter(
          (p) => p.category === cat.name
        ) || [];

      return acc;
    }, {} as Record<string, any[]>) || {};

  return (
    <div className="w-full bg-white min-h-screen pb-24 print:bg-white print:pb-0">

      {/* HEADER */}
      <div className="bg-gray-50 py-12 border-b border-gray-200 print:hidden">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Master Product Catalogue
            </h1>

            <p className="text-gray-500">
              Complete export price list for B2B distributors.
            </p>
          </div>

          <div className="flex gap-4">

            <Button
              onClick={handlePrint}
              variant="outline"
              className="border-gray-300 text-gray-700 bg-white"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print List
            </Button>

            <Button
              onClick={handlePrint}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>

          </div>
        </div>
      </div>

      {/* PRINT HEADER */}
      <div className="hidden print:block text-center py-8 border-b-2 border-primary mb-8">

        <h1 className="text-3xl font-bold text-primary mb-2">
          EUSTOMA PHARMA
        </h1>

        <p className="text-sm text-gray-500 uppercase tracking-widest">
          Master Export Catalogue
        </p>

        <p className="text-xs text-gray-400 mt-2">
          Generated on: {new Date().toLocaleDateString()}
        </p>

      </div>

      <div className="max-w-5xl mx-auto px-4 mt-12 print:mt-0">

        {categories?.map((category) => {

          const products = groupedProducts[category.name];

          if (!products || products.length === 0) {
            return null;
          }

          return (
            <div
              key={category.slug}
              className="mb-12 print:break-inside-avoid"
            >

              <div className="bg-primary text-white px-6 py-3 rounded-t-lg flex items-center gap-3 print:bg-primary print:text-white print:border-b-2 print:border-gray-800">

                <FileText className="w-5 h-5 opacity-70" />

                <h2 className="text-xl font-bold m-0">
                  {category.name}
                </h2>

              </div>

              <div className="overflow-x-auto rounded-b-lg border border-t-0 border-gray-200">

                <table className="w-full text-left border-collapse text-sm">

                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold uppercase text-xs tracking-wider">

                      <th className="py-3 px-4 w-[25%]">
                        Brand Name
                      </th>

                      <th className="py-3 px-4 w-[40%]">
                        Composition
                      </th>

                      <th className="py-3 px-4 w-[15%]">
                        Pack / Type
                      </th>

                      <th className="py-3 px-4 w-[20%] text-right">
                        Export Price (USD)
                      </th>

                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {products.map((product: any) => (

                      <tr
                        key={product.id}
                        className="hover:bg-blue-50/30 transition-colors"
                      >

                        <td className="py-3 px-4 font-bold text-gray-900">
                          {product.name}
                        </td>

                        <td className="py-3 px-4 text-gray-600">
                          {product.composition}
                        </td>

                        <td className="py-3 px-4 text-gray-500">

                          {product.pack}

                          <br />

                          <span className="text-[10px] uppercase text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded mt-1 inline-block">
                            {product.packType}
                          </span>

                        </td>

                        <td className="py-3 px-4 text-right font-bold text-primary">
                          $
                          {Number(product.exportPriceUsd || 0).toFixed(2)}
                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            </div>
          );
        })}

        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-500 print:block">

          <p className="font-bold text-gray-900 mb-2">
            Eustoma Pharma - Export Division
          </p>

          <p>
            F 51 & 52 Vardhman City Plaza,
            Dawa Bazar,
            Hamidia Road,
            Bhopal (M.P) - 462001
          </p>

          <p className="mt-2">
            Email: export@eustomalab.com |
            Phone: +91 9795216788
          </p>

        </div>

      </div>
    </div>
  );
}