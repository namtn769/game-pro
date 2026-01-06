import React from 'react';
import { Link } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    return (
        <div className="d-flex" style={{ minHeight: '100vh' }}>
            {/* Sidebar bên trái cố định */}
            <div className="bg-white border-end" style={{ width: '260px' }}>
                <div className="p-4 border-bottom">
                    <h5 className="text-primary fw-bold">GAME ADMIN</h5>
                </div>
                <div className="list-group list-group-flush p-2">
                    {/* QUAN TRỌNG: Dùng Link thay vì <a> */}
                    <Link href="/admin/dashboard" className="list-group-item list-group-item-action border-0">
                        <i className="bi bi-grid-fill me-2"></i> Bảng điều khiển
                    </Link>
                    <Link href="/admin/users" className="list-group-item list-group-item-action border-0">
                        <i className="bi bi-people-fill me-2"></i> Danh sách Admin
                    </Link>
                </div>
            </div>

            {/* Vùng nội dung bên phải thay đổi linh hoạt */}
            <div className="flex-grow-1 bg-light">
                {children}
            </div>
        </div>
    );
}