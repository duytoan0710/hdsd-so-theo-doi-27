import type { StepData } from './types';

export const PRESENTATION_DATA: StepData[] = [
  {
    menuTitle: {
      main: "SỔ THEO DÕI & ĐÁNH GIÁ HỌC SINH",
      sub: "(TIỂU HỌC)"
    },
    contentTitle: "SỔ THEO DÕI & ĐÁNH GIÁ HỌC SINH (TIỂU HỌC)",
    subsections: [
      {
        title: "SỔ THEO DÕI & ĐÁNH GIÁ HỌC SINH",
        description: `
<div class="space-y-6 text-left text-base text-slate-700">
    <!-- GIỚI THIỆU section -->
    <div class="p-5 bg-blue-50/70 rounded-xl border border-blue-200 shadow-sm">
        <h4 class="font-bold text-lg text-blue-900 mb-3">GIỚI THIỆU</h4>
        <p class="leading-relaxed">
            Sổ theo dõi & đánh giá học sinh là loại sổ sách cần được khởi tạo thành file XML và ký số. Đây là tài liệu có giá trị pháp lý, lưu trữ vĩnh viễn kết quả học tập của học sinh. Đối với <strong>Tiểu học</strong>, việc này được quy định trong <span class="font-semibold text-red-600">thông tư 27</span>.
        </p>
    </div>

    <!-- THỜI ĐIỂM section -->
    <div class="p-5 bg-green-50/70 rounded-xl border border-green-200 shadow-sm">
        <h4 class="font-bold text-lg text-green-900 mb-3">THỜI ĐIỂM THỰC HIỆN</h4>
        <p class="mb-3">Hệ thống hỗ trợ khởi tạo và ký số Sổ theo dõi & đánh giá học sinh tại 2 thời điểm:</p>
        <ul class="list-none space-y-2 pl-4">
             <li class="flex items-start">
                <span class="font-bold text-green-700 mr-2">1.</span>
                <span>Cuối học kỳ 1</span>
            </li>
            <li class="flex items-start">
                <span class="font-bold text-green-700 mr-2">2.</span>
                <span>Cuối năm học</span>
            </li>
        </ul>
    </div>

    <!-- LƯU Ý section -->
    <div class="p-5 bg-amber-50/70 rounded-xl border border-amber-200 shadow-sm">
        <h4 class="font-bold text-lg text-amber-900 mb-3">LƯU Ý</h4>
        <p class="font-bold text-red-600 leading-relaxed">
            Để có thể thực hiện Sổ theo dõi & đánh giá học sinh => Cần phải khóa sổ điểm => Ý nghĩa: Đảm bảo dữ liệu điểm đầy đủ, chính xác, không thể thay đổi.
        </p>
    </div>

    <!-- Buttons Section -->
    <div class="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
        <a href="https://mau-so-theo-doi-danh-gia-hoc-sinh-t.vercel.app/" target="_blank" rel="noopener noreferrer" class="bg-red-500 text-white font-bold uppercase py-3 px-8 rounded-lg hover:bg-red-600 transition-colors duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-px flex items-center space-x-2 w-full sm:w-auto justify-center">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <span>XEM MẪU SỔ</span>
        </a>
    </div>
</div>
`
      },
      {
        title: "QUY TRÌNH THỰC HIỆN",
        description: `
<div class="space-y-8 text-left text-base text-slate-700">
    <!-- BƯỚC 1: Sổ Ghi Điểm -->
    <div class="p-6 bg-blue-50/70 rounded-xl border border-blue-200 shadow-lg transition-all hover:shadow-xl hover:border-blue-300">
        <h4 class="font-bold text-xl text-blue-900 mb-5 flex items-center">
            <span class="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold mr-3 text-lg">1</span>
            BƯỚC 1: ĐỐI VỚI SỔ GHI ĐIỂM
        </h4>
        <div class="space-y-4 pl-11 relative before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-blue-200">
            <div class="flex items-start space-x-4 relative">
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>
                </div>
                <div>
                    <p class="font-semibold text-slate-800">Giáo viên bộ môn: <span class="font-normal">Cần phải khóa sổ điểm của mình.</span></p>
                </div>
            </div>
            <div class="flex items-start space-x-4 relative">
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>
                </div>
                <div>
                    <p class="font-semibold text-slate-800">Giáo viên chủ nhiệm: <span class="font-normal">Cần phải khóa sổ điểm của lớp mình.</span></p>
                </div>
            </div>
        </div>
    </div>

    <!-- BƯỚC 2: Sổ Theo Dõi & Đánh Giá Học Sinh -->
    <div class="p-6 bg-green-50/70 rounded-xl border border-green-200 shadow-lg transition-all hover:shadow-xl hover:border-green-300">
        <h4 class="font-bold text-xl text-green-900 mb-5 flex items-center">
            <span class="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full font-bold mr-3 text-lg">2</span>
            BƯỚC 2: ĐỐI VỚI SỔ THEO DÕI & ĐÁNH GIÁ HỌC SINH
        </h4>
        <div class="pl-8">
            <div id="interactive-timeline-container" class="relative py-4">
                <!-- Vertical line -->
                <div class="absolute left-4 top-5 bottom-5 w-1 bg-green-200 rounded" aria-hidden="true"></div>
                
                <!-- Step 1 -->
                <div data-step-index="0" class="timeline-step relative mb-8 last:mb-0 cursor-pointer group">
                    <div class="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white border-2 border-green-300 rounded-full transition-all duration-300 group-[.is-active]:bg-green-600 group-[.is-active]:border-white group-[.is-active]:shadow-lg">
                        <span class="font-bold text-sm text-slate-500 group-[.is-active]:text-white">2.1</span>
                    </div>
                    <div class="ml-4 p-5 bg-white/50 rounded-xl border-2 border-green-200 shadow-sm transition-all duration-300 group-[.is-active]:bg-white group-[.is-active]:border-green-500 group-[.is-active]:shadow-xl group-[.is-active]:scale-[1.02]">
                        <h5 class="font-bold text-lg text-slate-800">Cuối học kỳ 1/Cuối năm học</h5>
                        <p class="mt-1 text-slate-600"><span class="font-semibold">Học vụ</span> thực hiện khởi tạo Sổ theo dõi & đánh giá học sinh.</p>
                        <div class="mt-4 text-right">
                            <button data-view="tracking-book-init" class="bg-slate-200 text-slate-700 text-sm font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors duration-300 shadow group-[.is-active]:bg-green-500 group-[.is-active]:text-white group-[.is-active]:hover:bg-green-600">
                                Xem giao diện
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Step 2 -->
                <div data-step-index="1" class="timeline-step relative mb-8 last:mb-0 cursor-pointer group">
                     <div class="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white border-2 border-green-300 rounded-full transition-all duration-300 group-[.is-active]:bg-green-600 group-[.is-active]:border-white group-[.is-active]:shadow-lg">
                        <span class="font-bold text-sm text-slate-500 group-[.is-active]:text-white">2.2</span>
                    </div>
                    <div class="ml-4 p-5 bg-white/50 rounded-xl border-2 border-green-200 shadow-sm transition-all duration-300 group-[.is-active]:bg-white group-[.is-active]:border-green-500 group-[.is-active]:shadow-xl group-[.is-active]:scale-[1.02]">
                        <h5 class="font-bold text-lg text-slate-800">Giáo viên chủ nhiệm</h5>
                        <p class="mt-1 text-slate-600">Thực hiện ký số.</p>
                        <div class="mt-4 text-right">
                             <button data-view="homeroom-teacher-signature" class="bg-slate-200 text-slate-700 text-sm font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors duration-300 shadow group-[.is-active]:bg-green-500 group-[.is-active]:text-white group-[.is-active]:hover:bg-green-600">
                                Xem giao diện
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Step 3 -->
                <div data-step-index="2" class="timeline-step relative mb-8 last:mb-0 cursor-pointer group">
                    <div class="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white border-2 border-green-300 rounded-full transition-all duration-300 group-[.is-active]:bg-green-600 group-[.is-active]:border-white group-[.is-active]:shadow-lg">
                        <span class="font-bold text-sm text-slate-500 group-[.is-active]:text-white">2.3</span>
                    </div>
                    <div class="ml-4 p-5 bg-white/50 rounded-xl border-2 border-green-200 shadow-sm transition-all duration-300 group-[.is-active]:bg-white group-[.is-active]:border-green-500 group-[.is-active]:shadow-xl group-[.is-active]:scale-[1.02]">
                        <h5 class="font-bold text-lg text-slate-800">Hiệu trưởng</h5>
                        <p class="mt-1 text-slate-600">Ký số.</p>
                        <div class="mt-4 text-right">
                            <button data-view="principal-signature" class="bg-slate-200 text-slate-700 text-sm font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors duration-300 shadow group-[.is-active]:bg-green-500 group-[.is-active]:text-white group-[.is-active]:hover:bg-green-600">
                                Xem giao diện
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Step 4 -->
                <div data-step-index="3" class="timeline-step relative mb-8 last:mb-0 cursor-pointer group">
                    <div class="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white border-2 border-green-300 rounded-full transition-all duration-300 group-[.is-active]:bg-green-600 group-[.is-active]:border-white group-[.is-active]:shadow-lg">
                        <span class="font-bold text-sm text-slate-500 group-[.is-active]:text-white">2.4</span>
                    </div>
                    <div class="ml-4 p-5 bg-white/50 rounded-xl border-2 border-green-200 shadow-sm transition-all duration-300 group-[.is-active]:bg-white group-[.is-active]:border-green-500 group-[.is-active]:shadow-xl group-[.is-active]:scale-[1.02]">
                        <h5 class="font-bold text-lg text-slate-800">Văn thư</h5>
                        <p class="mt-1 text-slate-600">Ký số (Đóng dấu).</p>
                        <div class="mt-4 text-right">
                            <button data-view="clerk-stamp" class="bg-slate-200 text-slate-700 text-sm font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors duration-300 shadow group-[.is-active]:bg-green-500 group-[.is-active]:text-white group-[.is-active]:hover:bg-green-600">
                                Xem giao diện
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
`
      }
    ]
  }
];