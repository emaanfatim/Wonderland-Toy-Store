import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Tag,
  Package,
  ShoppingBag,
  Users,
  BarChart3,
  Settings,
  Bell,
  Crown,
  Sparkles,
  Gift,
  TrendingUp,
  Shield
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Today's Orders", value: "42", color: "from-pink-400 to-rose-400", icon: <ShoppingBag className="w-5 h-5" />, change: "+12%" },
    { label: "Active Products", value: "156", color: "from-purple-400 to-violet-500", icon: <Package className="w-5 h-5" />, change: "+5%" },
    { label: "Categories", value: "18", color: "from-blue-400 to-cyan-400", icon: <Tag className="w-5 h-5" />, change: "+2" },
    { label: "Total Revenue", value: "$8,240", color: "from-emerald-400 to-teal-500", icon: <TrendingUp className="w-5 h-5" />, change: "+23%" },
  ];

  const recentActivities = [
    { user: "Sarah Johnson", action: "added new unicorn plush", time: "2 min ago", type: "add" },
    { user: "Emma Wilson", action: "updated category pricing", time: "15 min ago", type: "update" },
    { user: "Michael Chen", action: "shipped order #ORD-4821", time: "45 min ago", type: "ship" },
    { user: "Lisa Parker", action: "added customer review", time: "1 hour ago", type: "review" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50/30 via-purple-50/20 to-rose-50/30 p-6">
      {/* Background Elements */}
      <div className="fixed top-0 left-0 w-60 h-60 rounded-full bg-gradient-to-r from-pink-200/20 to-transparent opacity-30 blur-3xl -z-10"></div>
      <div className="fixed bottom-0 right-0 w-80 h-80 rounded-full bg-gradient-to-l from-purple-200/20 to-transparent opacity-20 blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-lg">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-yellow-400 animate-pulse" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 flex items-center gap-2">
                <Shield className="w-4 h-4 text-pink-400" />
                Welcome back, Magic Manager! ✨
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-md transition-all">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-pink-400 rounded-full animate-ping opacity-75"></span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full"></span>
            </button>
            <div className="p-3 rounded-xl bg-gradient-to-r from-white/80 to-white/50 backdrop-blur-sm border border-white/50 shadow-sm">
              <Settings className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} bg-opacity-10`}>
                    <div className={`text-white bg-gradient-to-r ${stat.color} p-2 rounded-lg`}>
                      {stat.icon}
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
            </div>
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Quick Actions */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-pink-500" />
              Quick Management
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category Card */}
              <Link
                to="/admin/categories"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 shadow-md">
                    <Tag className="w-6 h-6 text-white" />
                  </div>
                  <Sparkles className="w-5 h-5 text-pink-300 group-hover:animate-spin transition-all" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Manage Categories</h3>
                <p className="text-gray-600 mb-4">Organize magical toy collections and themes</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-pink-600">View all 18 categories →</span>
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-300 to-rose-300"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-300 to-violet-300"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-300 to-cyan-300"></div>
                  </div>
                </div>
              </Link>

              {/* Toys Card */}
              <Link
                to="/admin/toys"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-purple-400 to-violet-500 shadow-md">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <Gift className="w-5 h-5 text-purple-300 group-hover:animate-bounce transition-all" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Manage Toys</h3>
                <p className="text-gray-600 mb-4">Add, edit, and organize enchanting toys</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-purple-600">156 active products →</span>
                  <div className="flex space-x-2">
                    <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">New</span>
                    <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm">Popular</span>
                  </div>
                </div>
              </Link>

              {/* Orders Card */}
              <Link
                to="/admin/orders"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-400 to-cyan-400 shadow-md">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-200 to-cyan-200 flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-600">42</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">View Orders</h3>
                <p className="text-gray-600 mb-4">Track and manage customer orders</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-600">Process pending orders →</span>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Today</div>
                    <div className="text-lg font-bold text-blue-600">$2,450</div>
                  </div>
                </div>
              </Link>

              {/* Customers Card */}
              <Link
                to="/admin/customers"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 shadow-md">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Active Users</div>
                    <div className="text-2xl font-bold text-emerald-600">892</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Manage Customers</h3>
                <p className="text-gray-600 mb-4">View and manage customer accounts</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-emerald-600">View customer insights →</span>
                  <span className="text-xs px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full">+32 new today</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Column - Recent Activity */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-pink-500" />
                    Recent Activity
                  </h3>
                  <span className="text-sm text-pink-500 font-medium">Live</span>
                </div>

                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-pink-50/50 transition-colors group"
                    >
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'add' ? 'bg-pink-100 text-pink-600' :
                        activity.type === 'update' ? 'bg-purple-100 text-purple-600' :
                        activity.type === 'ship' ? 'bg-blue-100 text-blue-600' :
                        'bg-emerald-100 text-emerald-600'
                      }`}>
                        {activity.type === 'add' ? <Package className="w-4 h-4" /> :
                         activity.type === 'update' ? <Tag className="w-4 h-4" /> :
                         activity.type === 'ship' ? <ShoppingBag className="w-4 h-4" /> :
                         <Users className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 truncate">{activity.user}</p>
                        <p className="text-sm text-gray-600">{activity.action}</p>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 p-3 text-center rounded-xl bg-gradient-to-r from-pink-50 to-rose-50 text-pink-600 font-medium hover:from-pink-100 hover:to-rose-100 transition-all">
                  View All Activity →
                </button>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 rounded-2xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-200/50 p-6">
                <h4 className="font-bold text-gray-800 mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Pending Reviews</span>
                    <span className="font-bold text-pink-600">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Low Stock Items</span>
                    <span className="font-bold text-amber-600">8</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Customer Messages</span>
                    <span className="font-bold text-blue-600">5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <div className="inline-flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse"></div>
            <span>Magical Dashboard • Last updated: Today, 2:45 PM</span>
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}