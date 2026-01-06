import React from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AdminLayout from '../Layouts/AdminLayout.jsx';

export default function UserList({ users }) {
    // Lấy props từ server, đảm bảo có giá trị mặc định là {}
    const { flash } = usePage().props; // Dòng này cực kỳ quan trọng
   const handleDelete = (id, name) => {
        if (confirm(`Bạn có chắc muốn xóa Admin: ${name}?`)) {
            // PHẢI dùng dấu huyền ` (backtick), KHÔNG dùng nháy đơn '
            // PHẢI có dấu / sau chữ users
            router.delete(`/admin/users/${id}`); 
        }
    };

    return (
        <div className="p-3">
            <Head title="Danh sách Admin" />
            
            <div className="card border-0 shadow-sm rounded-4">
                <div className="card-header bg-white py-3">
                    <h6 className="m-0 fw-bold text-primary">Danh sách tài khoản Admin</h6>
                </div>
                <div className="card-body p-0">
                    {/* Sử dụng dấu ? để nếu flash là undefined thì không lỗi */}
                    {flash?.success && (
                        <div className="alert alert-success m-3 border-0 shadow-sm">
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && <div className="alert alert-danger m-3">{flash.error}</div>}

                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4">ID</th>
                                    <th>Tên Admin</th>
                                    <th>Email</th>
                                    <th className="text-center">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users && users.length > 0 ? (
                                    users.map((user) => (
                                        <tr key={user.id}>
                                            <td className="ps-4 text-secondary">#{user.id}</td>
                                            <td className="fw-bold">{user.name}</td>
                                            <td className="text-muted">{user.email}</td>
                                            <td className="text-center">
                                                <button 
                                                    onClick={() => handleDelete(user.id, user.name)}
                                                    className="btn btn-sm btn-outline-danger border-0"
                                                >
                                                    <i className="bi bi-trash"></i> Xóa
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-4">Đang tải dữ liệu...</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

UserList.layout = page => <AdminLayout children={page} />