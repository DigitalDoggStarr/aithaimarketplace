import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Plus, Edit, Trash2, Tag, Download, Search } from 'lucide-react';
import { digitalProducts as initialProducts } from '../mockData';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';

const AdminProducts = () => {
  const [products, setProducts] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    image: '',
    category: '',
    downloads: 0
  });

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...editingProduct, ...formData } : p));
    } else {
      setProducts([...products, { id: String(products.length + 1), ...formData }]);
    }
    setIsDialogOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Digital Products</h1>
            <p className="text-gray-600 mt-1">Manage digital products for sale</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { setEditingProduct(null); setFormData({ name: '', description: '', price: '', originalPrice: '', image: '', category: '', downloads: 0 }); setIsDialogOpen(true); }} className="bg-orange-600 hover:bg-orange-700">
                <Plus className="w-4 h-4 mr-2" />Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader><DialogTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</DialogTitle></DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div><label className="text-sm font-medium">Product Name *</label><Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /></div>
                <div><label className="text-sm font-medium">Description *</label><textarea className="w-full px-3 py-2 border rounded-md" rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required /></div>
                <div className="grid grid-cols-3 gap-4">
                  <div><label className="text-sm font-medium">Price *</label><Input value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} placeholder="฿899" required /></div>
                  <div><label className="text-sm font-medium">Original Price</label><Input value={formData.originalPrice} onChange={(e) => setFormData({...formData, originalPrice: e.target.value})} placeholder="฿1,499" /></div>
                  <div><label className="text-sm font-medium">Category</label><Input value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} placeholder="Templates" /></div>
                </div>
                <div><label className="text-sm font-medium">Product Image URL</label><Input type="url" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} placeholder="https://..." /></div>
                <div><label className="text-sm font-medium">Downloads Count</label><Input type="number" value={formData.downloads} onChange={(e) => setFormData({...formData, downloads: parseInt(e.target.value)})} /></div>
                <div className="flex justify-end space-x-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-orange-600">{editingProduct ? 'Update' : 'Add Product'}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card><CardContent className="p-4"><div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" /><Input placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" /></div></CardContent></Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (\n            <Card key={product.id}>
              <CardContent className="p-0">
                <div className="relative aspect-video overflow-hidden rounded-t-lg bg-gray-200">
                  {product.image && <img src={product.image} alt={product.name} className="w-full h-full object-cover" />}
                  <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold flex items-center space-x-1">
                    <Tag className="w-3 h-3" /><span>SALE</span>
                  </div>
                  <div className="absolute top-3 left-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">{product.category}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                    <Download className="w-4 h-4" />
                    <span>{product.downloads} downloads</span>
                  </div>
                  <div className="flex items-baseline space-x-2 mb-4">
                    <span className="text-2xl font-bold">{product.price}</span>
                    <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => { setEditingProduct(product); setFormData(product); setIsDialogOpen(true); }}><Edit className="w-4 h-4" /></Button>
                    <Button size="sm" variant="outline" className="flex-1 text-red-600" onClick={() => { if(window.confirm('Delete product?')) setProducts(products.filter(p => p.id !== product.id)); }}><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
