import React, { useState, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { dashboard, manageBooking, adminBooking } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { 
  Users, 
  Calendar, 
  CheckCircle, 
  Clock, 
  XCircle, 
  TrendingUp,
  ClipboardList,
  UserPlus,
  BarChart3,
  Activity
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

// Interface for dashboard stats
interface DashboardStats {
    totalBookings: number;
    pendingBookings: number;
    confirmedBookings: number;
    cancelledBookings: number;
    todayBookings: number;
    thisWeekBookings: number;
    todayRevenue: number;
    occupancyRate: number;
    lastUpdated: string;
}

const mockRecentBookings = [
    {
        id: 1,
        invoice: 'INV175738323281',
        name: 'diego',
        date: '10-09-2025',
        shift: 'A',
        seat: 13,
        status: 'confirmed',
        category: 'umum'
    },
    {
        id: 2,
        invoice: 'INV175738318342',
        name: 'yessir',
        date: '10-09-2025',
        shift: 'A',
        seat: 14,
        status: 'pending',
        category: 'umum'
    },
    {
        id: 3,
        invoice: 'INV175738315123',
        name: 'fabio',
        date: '08-09-2025',
        shift: 'C',
        seat: 13,
        status: 'pending',
        category: 'pelajar'
    }
];

export default function Dashboard() {
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState<DashboardStats>({
        totalBookings: 0,
        pendingBookings: 0,
        confirmedBookings: 0,
        cancelledBookings: 0,
        todayBookings: 0,
        thisWeekBookings: 0,
        todayRevenue: 0,
        occupancyRate: 0,
        lastUpdated: ''
    });

    useEffect(() => {
        // Fetch real data from API
        const fetchDashboardStats = async () => {
            try {
                const response = await fetch('/api/dashboard/stats', {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setStats(data);
                } else {
                    console.error('Failed to fetch dashboard stats');
                }
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed': return 'bg-[#D1FADF] text-[#065F46]';
            case 'pending': return 'bg-[#FEEFCB] text-[#9A6A00]';
            case 'cancelled': return 'bg-[#FF0000] text-white';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'confirmed': return <CheckCircle className="w-4 h-4" />;
            case 'pending': return <Clock className="w-4 h-4" />;
            case 'cancelled': return <XCircle className="w-4 h-4" />;
            default: return <Clock className="w-4 h-4" />;
        }
    };

    if (isLoading) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Dashboard" />
                <div className="px-6 lg:px-8 py-6">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6">
                                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6">
                                <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                                <div className="space-y-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="h-16 bg-gray-200 rounded"></div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6">
                                <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                                <div className="space-y-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="h-16 bg-gray-200 rounded"></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="px-6 lg:px-8 py-6">
                {/* Header */}
                <div className="flex items-end gap-3 mb-6">
                    <h1 className="text-[32px] leading-tight font-bold text-[var(--ink-base)] dark:text-neutral-100">Dashboard</h1>
                    <div className="flex items-center gap-2 text-sm text-[#6B7280] dark:text-neutral-400">
                        <Activity className="w-4 h-4" />
                        <span>Last updated: {stats.lastUpdated ? new Date(stats.lastUpdated).toLocaleString('id-ID') : 'Loading...'}</span>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Total Bookings */}
                    <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.10)]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#6B7280] dark:text-neutral-400">Total Bookings</p>
                                <p className="text-2xl font-bold text-[var(--ink-base)] dark:text-neutral-100">{stats.totalBookings}</p>
                            </div>
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-[12px]">
                                <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm">
                            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                            <span className="text-green-600 dark:text-green-400">+12% from last month</span>
                        </div>
                    </div>

                    {/* Pending Bookings */}
                    <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.10)]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#6B7280] dark:text-neutral-400">Pending</p>
                                <p className="text-2xl font-bold text-[var(--ink-base)] dark:text-neutral-100">{stats.pendingBookings}</p>
                            </div>
                            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-[12px]">
                                <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm">
                            <span className="text-[#6B7280] dark:text-neutral-400">Needs approval</span>
                        </div>
                    </div>

                    {/* Confirmed Bookings */}
                    <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.10)]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#6B7280] dark:text-neutral-400">Confirmed</p>
                                <p className="text-2xl font-bold text-[var(--ink-base)] dark:text-neutral-100">{stats.confirmedBookings}</p>
                            </div>
                            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-[12px]">
                                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm">
                            <span className="text-green-600 dark:text-green-400">{stats.totalBookings > 0 ? Math.round((stats.confirmedBookings / stats.totalBookings) * 100) : 0}% of total</span>
                        </div>
                    </div>

                    {/* Today's Revenue */}
                    <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.10)]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#6B7280] dark:text-neutral-400">Today's Revenue</p>
                                <p className="text-2xl font-bold text-[var(--ink-base)] dark:text-neutral-100">Rp {stats.todayRevenue.toLocaleString('id-ID')}</p>
                            </div>
                            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-[12px]">
                                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm">
                            <Calendar className="w-4 h-4 text-blue-500 mr-1" />
                            <span className="text-[#6B7280] dark:text-neutral-400">From today's bookings</span>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Recent Bookings */}
                    <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.10)]">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100">Recent Bookings</h3>
                            <Link 
                                href={manageBooking().url}
                                className="text-sm text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                                View All
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {mockRecentBookings.map((booking) => (
                                <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-neutral-800 rounded-[12px]">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white dark:bg-neutral-700 rounded-[8px]">
                                            <Calendar className="w-4 h-4 text-[#6B7280] dark:text-neutral-400" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-[var(--ink-base)] dark:text-neutral-100">{booking.name}</p>
                                            <p className="text-sm text-[#6B7280] dark:text-neutral-400">{booking.invoice}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center gap-2 mb-1">
                                            {getStatusIcon(booking.status)}
                                            <span className={`inline-flex items-center px-2 py-1 rounded-[6px] text-xs font-medium ${getStatusColor(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-[#6B7280] dark:text-neutral-400">
                                            {booking.date} • Shift {booking.shift} • Seat {booking.seat}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.10)]">
                        <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100 mb-6">Quick Actions</h3>
                        <div className="space-y-4">
                            <Link 
                                href={adminBooking().url}
                                className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-neutral-800 rounded-[12px] hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
                            >
                                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-[12px]">
                                    <UserPlus className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="font-medium text-[var(--ink-base)] dark:text-neutral-100">Create Admin Booking</p>
                                    <p className="text-sm text-[#6B7280] dark:text-neutral-400">Add new booking from admin panel</p>
                                </div>
                            </Link>

                            <Link 
                                href={manageBooking().url}
                                className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-neutral-800 rounded-[12px] hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
                            >
                                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-[12px]">
                                    <ClipboardList className="w-6 h-6 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="font-medium text-[var(--ink-base)] dark:text-neutral-100">Manage Bookings</p>
                                    <p className="text-sm text-[#6B7280] dark:text-neutral-400">View and manage all bookings</p>
                                </div>
                            </Link>

                            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-neutral-800 rounded-[12px]">
                                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-[12px]">
                                    <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <p className="font-medium text-[var(--ink-base)] dark:text-neutral-100">View Reports</p>
                                    <p className="text-sm text-[#6B7280] dark:text-neutral-400">Coming soon...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Today's Summary */}
                <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.10)]">
                    <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100 mb-6">Today's Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-[12px]">
                            <Users className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-[var(--ink-base)] dark:text-neutral-100">{stats.todayBookings}</p>
                            <p className="text-sm text-[#6B7280] dark:text-neutral-400">Bookings Today</p>
                        </div>
                        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-[12px]">
                            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-[var(--ink-base)] dark:text-neutral-100">{stats.occupancyRate}%</p>
                            <p className="text-sm text-[#6B7280] dark:text-neutral-400">Occupancy Rate</p>
                        </div>
                        <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-[12px]">
                            <TrendingUp className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-[var(--ink-base)] dark:text-neutral-100">{stats.thisWeekBookings}</p>
                            <p className="text-sm text-[#6B7280] dark:text-neutral-400">This Week</p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
