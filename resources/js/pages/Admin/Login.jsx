import React from 'react';
import { useForm, Head, Link, usePage } from '@inertiajs/react';
import '/resources/css/style.css';
export default function Login() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <Head title="Đăng nhập Admin" />
            <div className="card card-game p-4" style={{ width: '400px' }}>
                {flash && flash.success && (
                    <div className="alert alert-success border-0 small text-center mb-4 py-2" 
                        style={{ backgroundColor: '#d1e7dd', color: '#0f5132' }}>
                        <i className="bi bi-check-circle me-2"></i>
                        {flash.success}
                    </div>
                )}
                <div className="text-center mb-4">
                    <h2 className="text-gold fw-bold">ADMIN LOGIN</h2>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label text-gold small">EMAIL</label>
                        <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            value={data.email} onChange={e => setData('email', e.target.value)} />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    <div className="mb-4">
                        <label className="form-label text-gold small">MẬT KHẨU</label>
                        <input type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            value={data.password} onChange={e => setData('password', e.target.value)} />
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>

                    <button type="submit" className="btn btn-gold w-100 py-2 mb-3" disabled={processing}>
                        {processing ? 'ĐANG KIỂM TRA...' : 'ĐĂNG NHẬP NGAY'}
                    </button>

                    {/* Nút Đăng ký (Đã sửa lỗi Link is not defined) */}
                    <Link 
                        href="/admin/register" 
                        className="btn btn-outline-light w-100 py-2 text-gold border-gold"
                        as="button"
                        type="button"
                    >
                        TẠO TÀI KHOẢN MỚI
                    </Link>
                </form>
            </div>
        </div>
    );
}