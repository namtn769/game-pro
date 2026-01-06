import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react'; // Phải có dòng này để hiểu file .jsx
import path from 'path'; // Thêm dòng này
export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx', // Chỉ định file chạy chính
            refresh: true,
        }),
        react(), // Kích hoạt plugin React
    ],
});