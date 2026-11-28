'use client';

import { useState } from 'react';
import { useUser } from '@/hooks/useAuth';
import { useProducts } from '@/hooks/useProducts';
import { createClient } from '@/lib/supabase/client';
import {
  PlusCircle,
  Package,
  Search,
  Download,
  Trash2,
  Edit2,
  Shield,
  Tag,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const PRODUCT_CATEGORIES = [
  'All Categories',
  'Electronics',
  'Appliances',
  'Mobile Phones',
  'Computers',
  'Accessories',
  'Other',
];

export default function ProductsPage() {
  const { user } = useUser();
  const { data: products = [], isLoading } = useProducts(user?.id || '');
  const supabase = createClient();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  // Filter products
  const filteredProducts = products.filter((product: any) => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      product.name?.toLowerCase().includes(searchLower) ||
      product.category?.toLowerCase().includes(searchLower);

    const matchesCategory =
      categoryFilter === 'All Categories' || product.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const handleSelectProduct = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(productId => productId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedProducts(
      selectedProducts.length === filteredProducts.length
        ? []
        : filteredProducts.map((p: any) => p.id)
    );
  };

  const handleDownload = () => {
    if (selectedProducts.length === 0) return;

    try {
      const productsToDownload = filteredProducts.filter((p: any) =>
        selectedProducts.includes(p.id)
      );

      const csvContent = [
        ['Product Name', 'Category', 'Price', 'Warranty', 'GST %'].join(','),
        ...productsToDownload.map((p: any) =>
          [
            p.name,
            p.category || '',
            p.default_price || 0,
            p.warranty_period || 'N/A',
            p.gst || 18,
          ].join(',')
        ),
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `products_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);

      alert(`Downloaded ${selectedProducts.length} products!`);
    } catch (e) {
      console.error(e);
      alert('Failed to download products');
    }
  };

  const handleDelete = async () => {
    if (selectedProducts.length === 0) return;

    if (
      !confirm(
        `Are you sure you want to delete ${selectedProducts.length} product(s)? This cannot be undone.`
      )
    ) {
      return;
    }

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .in('id', selectedProducts);

      if (error) throw error;

      setSelectedProducts([]);
      alert('Products deleted successfully!');
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert('Failed to delete products');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-gray-100">
              Products
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage your product catalog
            </p>
          </div>
          <button
            onClick={() => alert('Add Product feature coming soon!')}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] px-4 py-2.5 text-sm font-medium text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
          >
            <PlusCircle className="h-5 w-5" />
            Add Product
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products by name or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
          >
            {PRODUCT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {selectedProducts.length > 0 && (
            <>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download ({selectedProducts.length})
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete ({selectedProducts.length})
              </button>
            </>
          )}
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 dark:border-gray-600 text-[#FF3B30] focus:ring-[#FF3B30]"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Warranty
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  GST %
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="px-4 py-3">
                      <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-32"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    </td>
                  </tr>
                ))
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product: any) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={() => handleSelectProduct(product.id)}
                        className="rounded border-gray-300 dark:border-gray-600 text-[#FF3B30] focus:ring-[#FF3B30]"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] flex items-center justify-center">
                          <Package className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {product.name}
                          </div>
                          {product.is_frequently_used && (
                            <span className="text-xs text-[#FF3B30]">Popular</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                        <Tag className="w-3 h-3 mr-1" />
                        {product.category || 'Other'}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(product.default_price || 0)}
                    </td>
                    <td className="px-4 py-3">
                      {product.warranty_period ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                          <Shield className="w-3 h-3" />
                          {product.warranty_period}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">No warranty</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                      {product.gst || 18}%
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                        Active
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => alert('Edit feature coming soon!')}
                        className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <Package className="h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                        No products found
                      </h3>
                      <p className="text-sm text-gray-500 mb-4">
                        {searchQuery
                          ? 'Try adjusting your search or filters'
                          : 'Add your first product to get started'}
                      </p>
                      <button
                        onClick={() => alert('Add Product feature coming soon!')}
                        className="flex items-center gap-2 px-4 py-2 bg-[#FF3B30] text-white rounded-lg text-sm hover:bg-[#FF3B30]/90 transition-colors"
                      >
                        <PlusCircle className="h-4 w-4" />
                        Add Product
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary */}
      {!isLoading && filteredProducts.length > 0 && (
        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          {selectedProducts.length > 0 && ` · ${selectedProducts.length} selected`}
        </div>
      )}
    </div>
  );
}
