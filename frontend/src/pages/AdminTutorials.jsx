import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Plus, Edit, Trash2, Eye, Clock, Search } from 'lucide-react';
import { tutorialsAPI } from '../services/api';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { useToast } from '../hooks/use-toast';

const AdminTutorials = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTutorial, setEditingTutorial] = useState(null);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    views: '',
    thumbnail: '',
    video_id: '',
    is_free: true,
    category: ''
  });

  useEffect(() => {
    loadTutorials();
  }, []);

  const loadTutorials = async () => {
    try {
      setLoading(true);
      const data = await tutorialsAPI.getAll();
      setTutorials(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load tutorials",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredTutorials = tutorials.filter(tutorial =>
    tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tutorial.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    setEditingTutorial(null);
    setFormData({ title: '', description: '', duration: '', views: '', thumbnail: '', video_id: '', is_free: true, category: '' });
    setIsDialogOpen(true);
  };

  const handleEdit = (tutorial) => {
    setEditingTutorial(tutorial);
    setFormData(tutorial);
    setIsDialogOpen(true);
  };

  const handleDelete = async (tutorialId) => {
    if (!window.confirm('Are you sure you want to delete this tutorial?')) return;
    
    try {
      await tutorialsAPI.delete(tutorialId);
      toast({
        title: "Success",
        description: "Tutorial deleted successfully"
      });
      loadTutorials();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete tutorial",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingTutorial) {
        await tutorialsAPI.update(editingTutorial.id, formData);
        toast({
          title: "Success",
          description: "Tutorial updated successfully"
        });
      } else {
        await tutorialsAPI.create(formData);
        toast({
          title: "Success",
          description: "Tutorial created successfully"
        });
      }
      setIsDialogOpen(false);
      loadTutorials();
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${editingTutorial ? 'update' : 'create'} tutorial`,
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Tutorials</h1>
            <p className="text-gray-600 mt-1">Add, edit, or remove video tutorials</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAdd} className="bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tutorial
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingTutorial ? 'Edit Tutorial' : 'Add New Tutorial'}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium">Tutorial Title *</label>
                  <Input value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm font-medium">Description *</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md" rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Duration</label>
                    <Input value={formData.duration} onChange={(e) => setFormData({...formData, duration: e.target.value})} placeholder="15:30" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Views</label>
                    <Input value={formData.views} onChange={(e) => setFormData({...formData, views: e.target.value})} placeholder="12.5K" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <Input value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} placeholder="Beginner" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Thumbnail URL</label>
                  <Input type="url" value={formData.thumbnail} onChange={(e) => setFormData({...formData, thumbnail: e.target.value})} placeholder="https://..." />
                </div>
                <div>
                  <label className="text-sm font-medium">YouTube Video ID</label>
                  <Input value={formData.video_id} onChange={(e) => setFormData({...formData, video_id: e.target.value})} placeholder="dQw4w9WgXcQ" />
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="is_free" checked={formData.is_free} onChange={(e) => setFormData({...formData, is_free: e.target.checked})} className="w-4 h-4 text-green-600 rounded" />
                  <label htmlFor="is_free" className="text-sm font-medium">Free Tutorial</label>
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-green-600 hover:bg-green-700">{editingTutorial ? 'Update' : 'Add Tutorial'}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input type="text" placeholder="Search tutorials..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredTutorials.map((tutorial) => (
            <Card key={tutorial.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="relative aspect-video overflow-hidden rounded-t-lg bg-gray-200">
                  {tutorial.thumbnail && <img src={tutorial.thumbnail} alt={tutorial.title} className="w-full h-full object-cover" />}
                  <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{tutorial.duration}</span>
                  </div>
                  {tutorial.is_free ? (
                    <div className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded font-medium">FREE</div>
                  ) : (
                    <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded font-medium">MEMBER</div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <Badge variant="outline" className="mb-2">{tutorial.category}</Badge>
                      <h3 className="font-bold text-gray-900 mb-1">{tutorial.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{tutorial.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center space-x-1 text-gray-500 text-sm">
                      <Eye className="w-4 h-4" />
                      <span>{tutorial.views} views</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(tutorial)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDelete(tutorial.id)} className="text-red-600 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTutorials.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-500">No tutorials found. Add your first tutorial!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminTutorials;