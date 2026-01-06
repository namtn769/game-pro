import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import '/resources/css/style.css';
export default function Register() {
    // Khởi tạo form với các trường dữ liệu
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    // Hàm xử lý khi nhấn nút Đăng ký
    const handleSubmit = (e) => {
        console.log("Đang gửi dữ liệu:", data);
        e.preventDefault(); // Chặn việc load lại trang của trình duyệt
        post('/admin/register'); // Gửi dữ liệu qua Controller (PHP) bằng phương thức POST
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <Head title="Đăng ký Admin - Game Pro" />

            <div className="card card-game p-4" style={{ width: '450px' }}>
                <div className="text-center mb-4">
                    <h2 className="text-gold fw-bold">Register Admin</h2>
                    <p className="text-muted small">Hệ thống quản lý máy chủ Game</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Ô nhập tên */}
                    <div className="mb-3">
                        <label className="form-label text-gold small">TÊN HIỂN THỊ</label>
                        <input type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                            value={data.name} onChange={e => setData('name', e.target.value)} />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>

                    {/* Ô nhập Email */}
                    <div className="mb-3">
                        <label className="form-label text-gold small">EMAIL ĐĂNG NHẬP</label>
                        <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            value={data.email} onChange={e => setData('email', e.target.value)} />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    {/* Ô nhập Mật khẩu */}
                    <div className="mb-3">
                        <label className="form-label text-gold small">MẬT KHẨU</label>
                        <input type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            value={data.password} onChange={e => setData('password', e.target.value)} />
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>

                    {/* Ô xác nhận mật khẩu */}
                    <div className="mb-4">
                        <label className="form-label text-gold small">XÁC NHẬN MẬT KHẨU</label>
                        <input type="password" className="form-control"
                            value={data.password_confirmation} onChange={e => setData('password_confirmation', e.target.value)} />
                    </div>

                    {/* Nút bấm Đăng ký */}
                   <button type="submit" className="btn btn-gold w-100 py-2 mb-3" disabled={processing}>
                        {processing ? 'ĐANG KHỞI TẠO...' : 'XÁC NHẬN ĐĂNG KÝ'}
                    </button>

                    {/* NÚT THÊM MỚI: Nhảy ngay về trang Login */}
                    <div className="text-center">
                        <Link href="/admin/login" className="text-gold small text-decoration-none">
                            TÔI ĐÃ CÓ TÀI KHOẢN - ĐĂNG NHẬP
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}