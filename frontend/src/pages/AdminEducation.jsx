import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Plus, Edit, Trash2, ExternalLink, Search } from 'lucide-react';
import { educationalCenters as initialCenters } from '../mockData';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';

const AdminEducation = () => {
  const [centers, setCenters] = useState(initialCenters);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCenter, setEditingCenter] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    logo: '',
    link: '',
    courses: 0,
    students: ''
  });

  const filteredCenters = centers.filter(center => center.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCenter) {
      setCenters(centers.map(c => c.id === editingCenter.id ? { ...editingCenter, ...formData } : c));
    } else {
      setCenters([...centers, { id: String(centers.length + 1), ...formData }]);
    }
    setIsDialogOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Education Centers</h1>
            <p className="text-gray-600 mt-1">Manage partner education centers</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { setEditingCenter(null); setFormData({ name: '', description: '', logo: '', link: '', courses: 0, students: '' }); setIsDialogOpen(true); }} className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />Add Center
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader><DialogTitle>{editingCenter ? 'Edit Center' : 'Add Center'}</DialogTitle></DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div><label className="text-sm font-medium">Center Name *</label><Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /></div>
                <div><label className="text-sm font-medium">Description *</label><textarea className="w-full px-3 py-2 border rounded-md" rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm font-medium">Logo URL</label><Input type="url" value={formData.logo} onChange={(e) => setFormData({...formData, logo: e.target.value})} /></div>
                  <div><label className="text-sm font-medium">Website Link *</label><Input type="url" value={formData.link} onChange={(e) => setFormData({...formData, link: e.target.value})} required /></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm font-medium">Courses Count</label><Input type="number" value={formData.courses} onChange={(e) => setFormData({...formData, courses: parseInt(e.target.value)})} /></div>
                  <div><label className="text-sm font-medium">Students</label><Input value={formData.students} onChange={(e) => setFormData({...formData, students: e.target.value})} placeholder="10,000+" /></div>
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-purple-600">{editingCenter ? 'Update' : 'Add'}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card><CardContent className="p-4"><div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" /><Input placeholder="Search centers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" /></div></CardContent></Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCenters.map((center) => (
            <Card key={center.id}>
              <CardContent className="p-6">
                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100 mx-auto mb-4">
                  {center.logo ? <img src={center.logo} alt={center.name} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-2xl">{center.name.charAt(0)}</div>}
                </div>
                <h3 className="font-bold text-center mb-2">{center.name}</h3>
                <p className="text-sm text-gray-600 text-center mb-4 line-clamp-3">{center.description}</p>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-purple-50 rounded p-2 text-center"><div className="text-lg font-bold">{center.courses}</div><div className="text-xs text-gray-600">Courses</div></div>
                  <div className="bg-purple-50 rounded p-2 text-center"><div className="text-lg font-bold">{center.students}</div><div className="text-xs text-gray-600">Students</div></div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => { setEditingCenter(center); setFormData(center); setIsDialogOpen(true); }}><Edit className="w-4 h-4" /></Button>
                  <Button size="sm" variant="outline" className="flex-1 text-red-600" onClick={() => { if(window.confirm('Delete?')) setCenters(centers.filter(c => c.id !== center.id)); }}><Trash2 className="w-4 h-4" /></Button>
                  <a href={center.link} target="_blank" rel="noopener noreferrer"><Button size="sm" variant="outline"><ExternalLink className="w-4 h-4" /></Button></a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminEducation;