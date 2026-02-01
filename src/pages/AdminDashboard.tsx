import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Package, FolderTree, ShoppingCart, Users, 
  BarChart3, Settings, LogOut, Plus, TrendingUp, DollarSign, ShoppingBag 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

type AdminTab = 'dashboard' | 'products' | 'categories' | 'orders' | 'users';

export default function AdminDashboard() {
  const { user, isAdmin, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate('/');
    }
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchStats();
    }
  }, [isAdmin]);

  const fetchStats = async () => {
    const [productsRes, ordersRes] = await Promise.all([
      supabase.from('products').select('id', { count: 'exact' }),
      supabase.from('orders').select('id, total_amount'),
    ]);

    setStats({
      totalProducts: productsRes.count || 0,
      totalOrders: ordersRes.data?.length || 0,
      totalUsers: 0,
      totalRevenue: ordersRes.data?.reduce((sum, o) => sum + Number(o.total_amount), 0) || 0,
    });
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const tabs = [
    { id: 'dashboard' as AdminTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products' as AdminTab, label: 'Products', icon: Package },
    { id: 'categories' as AdminTab, label: 'Categories', icon: FolderTree },
    { id: 'orders' as AdminTab, label: 'Orders', icon: ShoppingCart },
    { id: 'users' as AdminTab, label: 'Users', icon: Users },
  ];

  const statCards = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-primary' },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-secondary' },
    { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-success' },
    { label: 'Growth', value: '+12%', icon: TrendingUp, color: 'text-accent' },
  ];

  return (
    <div className="min-h-screen flex bg-muted/30">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-6 hidden md:block">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <span className="font-serif text-xl font-bold text-primary">
            Pickle<span className="text-secondary">Palace</span>
          </span>
        </Link>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Admin Panel</p>
        
        <nav className="space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, Admin!</p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {statCards.map((stat) => (
                <div key={stat.label} className="bg-card rounded-xl border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    <span className="text-xs text-muted-foreground uppercase">{stat.label}</span>
                  </div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-serif text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-4">
                <Button variant="default" className="gap-2" onClick={() => setActiveTab('products')}>
                  <Plus className="w-4 h-4" /> Add Product
                </Button>
                <Button variant="outline" className="gap-2" onClick={() => setActiveTab('categories')}>
                  <Plus className="w-4 h-4" /> Add Category
                </Button>
                <Button variant="outline" className="gap-2" onClick={() => setActiveTab('orders')}>
                  <ShoppingCart className="w-4 h-4" /> View Orders
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="font-serif text-3xl font-bold">Products</h1>
              <Button variant="hero" className="gap-2">
                <Plus className="w-4 h-4" /> Add Product
              </Button>
            </div>
            <div className="bg-card rounded-xl border border-border p-12 text-center">
              <Package className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">Product Management</h3>
              <p className="text-muted-foreground">
                Add sample products from the database to see them here
              </p>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="font-serif text-3xl font-bold">Categories</h1>
              <Button variant="hero" className="gap-2">
                <Plus className="w-4 h-4" /> Add Category
              </Button>
            </div>
            <div className="bg-card rounded-xl border border-border p-12 text-center">
              <FolderTree className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">Category Management</h3>
              <p className="text-muted-foreground">
                Organize your products into categories
              </p>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-bold">Orders</h1>
            <div className="bg-card rounded-xl border border-border p-12 text-center">
              <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">No Orders Yet</h3>
              <p className="text-muted-foreground">
                Orders will appear here once customers start placing them
              </p>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-bold">Users</h1>
            <div className="bg-card rounded-xl border border-border p-12 text-center">
              <Users className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">User Management</h3>
              <p className="text-muted-foreground">
                View and manage registered users
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
