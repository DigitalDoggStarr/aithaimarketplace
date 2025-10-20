import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Wrench, BookOpen, GraduationCap, Package, Users, TrendingUp } from 'lucide-react';
import { aiTools, tutorials, educationalCenters, digitalProducts } from '../mockData';

const AdminDashboard = () => {
  const stats = [
    {
      title: 'AI Tools',
      value: aiTools.length,
      icon: Wrench,
      color: 'bg-blue-500',
      link: '/admin/tools'
    },
    {
      title: 'Tutorials',
      value: tutorials.length,
      icon: BookOpen,
      color: 'bg-green-500',
      link: '/admin/tutorials'
    },
    {
      title: 'Education Centers',
      value: educationalCenters.length,
      icon: GraduationCap,
      color: 'bg-purple-500',
      link: '/admin/education'
    },
    {
      title: 'Digital Products',
      value: digitalProducts.length,
      icon: Package,
      color: 'bg-orange-500',
      link: '/admin/products'
    },
    {
      title: 'Total Users',
      value: '0',
      icon: Users,
      color: 'bg-pink-500',
      link: '/admin/users'
    },
    {
      title: 'Page Views',
      value: '1.2K',
      icon: TrendingUp,
      color: 'bg-teal-500',
      link: '#'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome Message */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-6 text-white">
          <h1 className="text-3xl font-bold mb-2">Welcome to Admin Panel</h1>
          <p className="text-purple-100">Manage your AiThaiMarketPlace.xyz content from here</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-4 rounded-full`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <a href="/admin/tools" className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-center">
                <Wrench className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <p className="font-medium">Add AI Tool</p>
              </a>
              <a href="/admin/tutorials" className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-center">
                <BookOpen className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <p className="font-medium">Add Tutorial</p>
              </a>
              <a href="/admin/education" className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-center">
                <GraduationCap className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <p className="font-medium">Add Center</p>
              </a>
              <a href="/admin/products" className="p-4 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all text-center">
                <Package className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                <p className="font-medium">Add Product</p>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-gray-600">Database seeded with initial content</p>
                <span className="text-gray-400 ml-auto">Just now</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <p className="text-gray-600">Admin panel activated</p>
                <span className="text-gray-400 ml-auto">1 min ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
