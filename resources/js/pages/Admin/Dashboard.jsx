import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '../Layouts/AdminLayout.jsx';
export default function Dashboard({ adminCount, users }) {
    return (
        <>
            <Head title="Bảng điều khiển" />
            {/* CHỈ ĐỂ LẠI NỘI DUNG BÊN PHẢI Ở ĐÂY */}
            <div className="row mb-4">
                 {/* Các thẻ thống kê... */}
            </div>
            {/* Bảng danh sách... */}
        </>
    );
}

// Layout sẽ giữ Sidebar và Navbar cố định
Dashboard.layout = page => <AdminLayout children={page} />