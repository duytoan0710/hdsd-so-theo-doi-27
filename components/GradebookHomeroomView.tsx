import React, { useState, useEffect } from 'react';
import { ArrowLeftIcon, ChevronDownIcon } from './icons';

interface StudentData {
  id: number;
  studentId: string;
  name: string;
  // Subjects with scores
  vietnamese: string;
  math: string;
  english: string;
  historyGeo: string;
  science: string;
  techInformatics: string;
  // Subjects with grades (Đ/CĐ)
  ethics: string;
  music: string;
  art: string;
  pe: string;
  experiential: string;
  // Results
  academic: string; // HT/T/Đ/CĐ
  conduct: string; // T/Đ/C/CĐ
  // End of year fields
  totalAbsences?: number;
  promotionStatus?: string;
  reportComment?: string;
}

// Mock data for Semester 1 (Primary School)
const semester1StudentData: StudentData[] = [
  { id: 1, studentId: '792069126679', name: 'Nguyễn Đức Anh', vietnamese: '8.0', math: '8.5', english: '7.5', historyGeo: '8.0', science: '7.0', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'T', conduct: 'T' },
  { id: 2, studentId: '792069126680', name: 'Nguyễn Hải Anh', vietnamese: '7.5', math: '8.0', english: '7.0', historyGeo: '7.5', science: '6.5', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'T', conduct: 'T' },
  { id: 3, studentId: '792069126681', name: 'Nguyễn Hoàng Anh', vietnamese: '6.5', math: '7.0', english: '6.0', historyGeo: '6.5', science: '7.5', techInformatics: 'Đ', ethics: 'T', music: 'CĐ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'Đ', conduct: 'Đ' },
  { id: 4, studentId: '792069126682', name: 'Phạm Quốc Anh', vietnamese: '8.5', math: '9.0', english: '8.0', historyGeo: '8.5', science: '8.0', techInformatics: 'T', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'HT', conduct: 'T' },
  { id: 5, studentId: '792069126683', name: 'Phan Hà Châu Anh', vietnamese: '7.0', math: '6.5', english: '5.5', historyGeo: '6.0', science: '6.0', techInformatics: 'CĐ', ethics: 'Đ', music: 'Đ', art: 'Đ', pe: 'CĐ', experiential: 'Đ', academic: 'C', conduct: 'C' },
  { id: 6, studentId: '792069126684', name: 'Phạm Băng Băng', vietnamese: '9.0', math: '9.5', english: '8.5', historyGeo: '9.0', science: '9.0', techInformatics: 'T', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'HT', conduct: 'T' },
  { id: 7, studentId: '792069126685', name: 'Trần Lưu Hải Băng', vietnamese: '7.5', math: '7.0', english: '6.5', historyGeo: '7.0', science: '7.0', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'T', conduct: 'Đ' },
  { id: 8, studentId: '792069126686', name: 'Đỗ Quan Tú Cầm', vietnamese: '8.0', math: '7.5', english: '7.0', historyGeo: '8.0', science: '8.0', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'T', conduct: 'T' },
  { id: 9, studentId: '792069126687', name: 'Nguyễn Hoàng Bảo Châu', vietnamese: '8.5', math: '8.0', english: '8.0', historyGeo: '8.5', science: '8.5', techInformatics: 'T', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'HT', conduct: 'T' },
  { id: 10, studentId: '792069126688', name: 'Nguyễn Yến Chi', vietnamese: '7.0', math: '7.5', english: '6.5', historyGeo: '7.0', science: '7.0', techInformatics: 'Đ', ethics: 'Đ', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'Đ', academic: 'Đ', conduct: 'Đ' },
];

// Mock data for Semester 2 (Primary School)
const semester2StudentData: StudentData[] = [
  { id: 1, studentId: '792069126679', name: 'Nguyễn Đức Anh', vietnamese: '8.5', math: '8.0', english: '8.0', historyGeo: '8.5', science: '7.5', techInformatics: 'T', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'HT', conduct: 'T' },
  { id: 2, studentId: '792069126680', name: 'Nguyễn Hải Anh', vietnamese: '8.0', math: '8.5', english: '7.5', historyGeo: '8.0', science: '7.0', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'T', conduct: 'T' },
  { id: 3, studentId: '792069126681', name: 'Nguyễn Hoàng Anh', vietnamese: '7.0', math: '7.5', english: '6.5', historyGeo: '7.0', science: '8.0', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'Đ', conduct: 'Đ' },
  { id: 4, studentId: '792069126682', name: 'Phạm Quốc Anh', vietnamese: '9.0', math: '8.5', english: '8.5', historyGeo: '9.0', science: '8.5', techInformatics: 'T', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'HT', conduct: 'T' },
  { id: 5, studentId: '792069126683', name: 'Phan Hà Châu Anh', vietnamese: '6.5', math: '7.0', english: '6.0', historyGeo: '6.5', science: '6.5', techInformatics: 'Đ', ethics: 'Đ', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'Đ', academic: 'Đ', conduct: 'C' },
  { id: 6, studentId: '792069126684', name: 'Phạm Băng Băng', vietnamese: '9.5', math: '9.0', english: '9.0', historyGeo: '9.5', science: '9.5', techInformatics: 'T', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'HT', conduct: 'T' },
  { id: 7, studentId: '792069126685', name: 'Trần Lưu Hải Băng', vietnamese: '8.0', math: '7.5', english: '7.0', historyGeo: '7.5', science: '7.5', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'T', conduct: 'Đ' },
  { id: 8, studentId: '792069126686', name: 'Đỗ Quan Tú Cầm', vietnamese: '8.5', math: '8.0', english: '7.5', historyGeo: '8.5', science: '8.5', techInformatics: 'Đ', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'T', conduct: 'T' },
  { id: 9, studentId: '792069126687', name: 'Nguyễn Hoàng Bảo Châu', vietnamese: '9.0', math: '8.5', english: '8.5', historyGeo: '9.0', science: '9.0', techInformatics: 'T', ethics: 'T', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'T', academic: 'HT', conduct: 'T' },
  { id: 10, studentId: '792069126688', name: 'Nguyễn Yến Chi', vietnamese: '7.5', math: '8.0', english: '7.0', historyGeo: '7.5', science: '7.5', techInformatics: 'Đ', ethics: 'Đ', music: 'Đ', art: 'Đ', pe: 'Đ', experiential: 'Đ', academic: 'Đ', conduct: 'Đ' },
];

const calculateYearlyData = (sem1Data: StudentData[], sem2Data: StudentData[]): StudentData[] => {
    return sem1Data.map((s1): StudentData | null => {
        const s2 = sem2Data.find(s => s.id === s1.id);
        if (!s2) return null;

        const calculateAvg = (val1: string, val2: string) => {
            const num1 = parseFloat(val1);
            const num2 = parseFloat(val2);
            if (isNaN(num1) || isNaN(num2)) return 'N/A';
            return ((num1 + 2 * num2) / 3).toFixed(1);
        };
        
        const determineOverallResult = (val1: string, val2: string, passValues: string[]) => {
             if (!passValues.includes(val1) || !passValues.includes(val2)) return 'CĐ';
             if (val1 === 'T' || val2 === 'T') return 'T';
             return 'Đ';
        }

        return {
            ...s1,
            vietnamese: calculateAvg(s1.vietnamese, s2.vietnamese),
            math: calculateAvg(s1.math, s2.math),
            english: calculateAvg(s1.english, s2.english),
            historyGeo: calculateAvg(s1.historyGeo, s2.historyGeo),
            science: calculateAvg(s1.science, s2.science),
            
            techInformatics: determineOverallResult(s1.techInformatics, s2.techInformatics, ['T', 'Đ']),
            ethics: determineOverallResult(s1.ethics, s2.ethics, ['T', 'Đ']),
            music: determineOverallResult(s1.music, s2.music, ['Đ']),
            art: determineOverallResult(s1.art, s2.art, ['Đ']),
            pe: determineOverallResult(s1.pe, s2.pe, ['Đ']),
            experiential: determineOverallResult(s1.experiential, s2.experiential, ['T', 'Đ']),

            academic: s2.academic,
            conduct: s2.conduct,
            totalAbsences: Math.floor(Math.random() * 5),
            promotionStatus: 'Lên lớp',
            reportComment: '',
        };
    }).filter((s): s is StudentData => s !== null);
};

const GradebookHomeroomView: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [view, setView] = useState('Học kỳ 2');
    const [students, setStudents] = useState<StudentData[]>(semester2StudentData);

    useEffect(() => {
      if (view === 'Học kỳ 1') {
        setStudents(semester1StudentData);
      } else if (view === 'Học kỳ 2') {
        setStudents(semester2StudentData);
      } else if (view === 'Cả năm') {
        const yearlyData = calculateYearlyData(semester1StudentData, semester2StudentData);
        setStudents(yearlyData);
      }
    }, [view]);


    const handleStudentDataChange = (studentId: number, field: keyof StudentData, value: string | number) => {
        setStudents(prevStudents =>
            prevStudents.map(student =>
                student.id === studentId ? { ...student, [field]: value } : student
            )
        );
    };

    return (
        <div className="fixed inset-0 z-50 bg-[#f1f5f9] font-sans" aria-modal="true" role="dialog">
            <div className="flex h-screen">
                {/* Sidebar */}
                <aside className="w-64 bg-[#0f172a] text-slate-300 flex flex-col flex-shrink-0">
                    <div className="h-16 flex items-center justify-center border-b border-slate-700 px-4">
                        <h2 className="text-xl font-bold text-white text-center">Sổ Ghi Điểm</h2>
                    </div>
                    <nav className="flex-1 p-4 space-y-2">
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm font-semibold hover:bg-slate-700 rounded-lg">
                            Quản lý theo bộ môn
                        </a>
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm font-semibold bg-slate-700 text-white rounded-lg">
                            Quản lý theo lớp học
                        </a>
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm font-semibold hover:bg-slate-700 rounded-lg">
                            Thi lại và xét lên lớp
                        </a>
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm font-semibold hover:bg-slate-700 rounded-lg">
                            Tổng hợp kết quả sau thi lại
                        </a>
                    </nav>
                </aside>
                
                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Content Area */}
                    <main className="flex-1 overflow-y-auto p-6">
                        <div className="flex justify-end mb-4">
                            <button onClick={onClose} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                                <ArrowLeftIcon className="w-4 h-4" />
                                <span>Quay lại bài trình bày</span>
                            </button>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                             {/* Filters and Title */}
                             <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center space-x-4">
                                    <div>
                                        <label className="text-sm font-medium text-slate-600 block mb-1">Năm học</label>
                                        <select defaultValue="2025-2026" className="p-2 border border-slate-300 rounded-md bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                            <option>2024-2025</option>
                                            <option>2025-2026</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-slate-600 block mb-1">Học kỳ</label>
                                        <select value={view} onChange={(e) => setView(e.target.value)} className="p-2 border border-slate-300 rounded-md bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                            <option value="Học kỳ 1">Học kỳ 1</option>
                                            <option value="Học kỳ 2">Học kỳ 2</option>
                                            <option value="Cả năm">Cả năm</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-slate-600 block mb-1">Tên lớp</label>
                                        <select defaultValue="5A1" className="p-2 border border-slate-300 rounded-md bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                            <option>5A1</option>
                                            <option>5A2</option>
                                        </select>
                                    </div>
                                </div>
                             </div>

                             {/* Action Bar */}
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <p className="font-semibold text-slate-800">Sĩ số học sinh: {students.length}</p>
                                    <p className="text-sm text-slate-500">GVCN có thể nhập kết quả rèn luyện{view === 'Cả năm' && ' và các thông tin cuối năm'}.</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button className="px-4 py-2 bg-red-600 text-white font-semibold rounded-md text-sm shadow-sm hover:bg-red-700">Chốt sổ</button>
                                    <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md text-sm shadow-sm hover:bg-blue-700">Lưu</button>
                                </div>
                            </div>

                             {/* Table Area */}
                             <div className="overflow-x-auto border border-slate-300">
                                <table className="w-full text-sm text-slate-600 table-auto min-w-[1760px] border-collapse">
                                    <thead className="text-xs text-slate-700 sticky top-0 z-20 bg-slate-100">
                                        <tr className="[&>th]:font-bold [&>th]:px-3 [&>th]:py-3 [&>th]:border [&>th]:border-slate-300 [&>th]:align-middle">
                                            <th rowSpan={2} className="w-12 text-center">STT</th>
                                            <th rowSpan={2} className="w-36 text-center">Mã học sinh</th>
                                            <th rowSpan={2} className="w-56 text-left pl-2">Họ và tên</th>
                                            <th colSpan={6} className="text-center">Môn học đánh giá bằng điểm số</th>
                                            <th colSpan={5} className="text-center">Môn học đánh giá bằng nhận xét</th>
                                            <th colSpan={view === 'Cả năm' ? 5 : 2} className="text-center">Kết quả {view}</th>
                                        </tr>
                                        <tr className="[&>th]:font-medium [&>th]:px-3 [&>th]:py-2 [&>th]:border [&>th]:border-slate-300 [&>th]:align-middle">
                                            <th className="w-20 text-center">Tiếng Việt</th>
                                            <th className="w-16 text-center">Toán</th>
                                            <th className="w-16 text-center">Ngoại ngữ</th>
                                            <th className="w-24 text-center">Lịch sử & Địa lí</th>
                                            <th className="w-20 text-center">Khoa học</th>
                                            <th className="w-28 text-center">Tin học & Công nghệ</th>
                                            <th className="w-16 text-center">Đạo đức</th>
                                            <th className="w-16 text-center">Âm nhạc</th>
                                            <th className="w-16 text-center">Mĩ thuật</th>
                                            <th className="w-16 text-center">GD thể chất</th>
                                            <th className="w-24 text-center">HĐ trải nghiệm</th>
                                            <th className="w-20 text-center">Học tập</th>
                                            <th className="w-20 text-center">Phẩm chất, năng lực</th>
                                            {view === 'Cả năm' && (
                                                <>
                                                    <th className="w-24 text-center">Tổng ngày nghỉ</th>
                                                    <th className="w-28 text-center">Xét lên lớp</th>
                                                    <th className="w-56 text-center">Nhận xét học bạ</th>
                                                </>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {students.map((student, index) => (
                                            <tr key={student.id} className="bg-white hover:bg-slate-50 [&>td]:px-3 [&>td]:py-0 [&>td]:border [&>td]:border-slate-300">
                                                <td className="font-medium text-slate-700 text-center h-12">{index + 1}</td>
                                                <td className="text-center">{student.studentId}</td>
                                                <td className="font-semibold text-slate-900 whitespace-nowrap text-left pl-2">{student.name}</td>
                                                <td className="text-center">{student.vietnamese}</td>
                                                <td className="text-center">{student.math}</td>
                                                <td className="text-center">{student.english}</td>
                                                <td className="text-center">{student.historyGeo}</td>
                                                <td className="text-center">{student.science}</td>
                                                <td className="text-center">{student.techInformatics}</td>
                                                <td className="text-center">{student.ethics}</td>
                                                <td className="text-center">{student.music}</td>
                                                <td className="text-center">{student.art}</td>
                                                <td className="text-center">{student.pe}</td>
                                                <td className="text-center">{student.experiential}</td>

                                                <td className="font-bold text-center">{student.academic}</td>
                                                <td className="text-center align-middle">
                                                    <div className="relative inline-flex items-center group">
                                                        <select
                                                            value={student.conduct}
                                                            onChange={(e) => handleStudentDataChange(student.id, 'conduct', e.target.value)}
                                                            className="appearance-none bg-transparent hover:bg-slate-100 rounded-md font-bold text-slate-800 text-center cursor-pointer pl-4 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200 w-24"
                                                            aria-label={`Kết quả rèn luyện của ${student.name}`}
                                                        >
                                                            <option value="T">Tốt</option>
                                                            <option value="Đ">Đạt</option>
                                                            <option value="C">Cần cố gắng</option>
                                                        </select>
                                                        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500 group-hover:text-slate-800 transition-colors duration-200">
                                                            <ChevronDownIcon className="w-5 h-5"/>
                                                        </div>
                                                    </div>
                                                </td>
                                                {view === 'Cả năm' && (
                                                    <>
                                                      <td className="p-0 align-middle">
                                                          <input type="number" value={student.totalAbsences} onChange={e => handleStudentDataChange(student.id, 'totalAbsences', parseInt(e.target.value) || 0)} className="w-full h-full p-2 text-center bg-transparent border-0 rounded-md focus:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"/>
                                                      </td>
                                                      <td className="p-0 align-middle">
                                                        <select value={student.promotionStatus} onChange={e => handleStudentDataChange(student.id, 'promotionStatus', e.target.value)} className="w-full h-full p-2 text-center bg-transparent border-0 rounded-md focus:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors appearance-none">
                                                          <option>Lên lớp</option>
                                                          <option>Thi lại</option>
                                                          <option>Rèn luyện lại</option>
                                                          <option>Ở lại lớp</option>
                                                        </select>
                                                      </td>
                                                      <td className="p-0 align-middle">
                                                        <input type="text" value={student.reportComment} onChange={e => handleStudentDataChange(student.id, 'reportComment', e.target.value)} placeholder="Nhập nhận xét..." className="w-full h-full p-2 text-left bg-transparent border-0 rounded-md focus:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"/>
                                                      </td>
                                                    </>
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                             </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default GradebookHomeroomView;