import React, { useState } from 'react';
import { ArrowLeftIcon } from './icons';

interface ReExamSubject {
  name: string;
  score: string;
  isGrade: boolean; // Differentiates between numeric score and grade (Đ/CĐ)
}

interface ReExamStudent {
  id: number;
  studentId: string;
  name: string;
  className: string;
  initialAcademicResult: string;
  initialConductResult: string;
  category: string;
  subjects: ReExamSubject[];
}

const initialStudentsData: ReExamStudent[] = [
  {
    id: 1,
    studentId: '792069126687',
    name: 'Nguyễn Hoàng Bảo Châu',
    className: '5A1',
    initialAcademicResult: 'Chưa đạt',
    initialConductResult: 'Tốt',
    category: 'Thi lại',
    subjects: [
      { name: 'Tiếng Việt', score: '8', isGrade: false },
    ],
  },
   {
    id: 2,
    studentId: '792069126683',
    name: 'Phan Hà Châu Anh',
    className: '5A1',
    initialAcademicResult: 'Chưa đạt',
    initialConductResult: 'Tốt',
    category: 'Thi lại',
    subjects: [
      { name: 'Tin học và Công nghệ', score: '7', isGrade: false },
      { name: 'Ngoại ngữ 1', score: '6', isGrade: false },
    ],
  },
  {
    id: 3,
    studentId: '792069126686',
    name: 'Đỗ Quan Tú Cầm',
    className: '5A1',
    initialAcademicResult: 'Chưa đạt',
    initialConductResult: 'Tốt',
    category: 'Thi lại',
    subjects: [
      { name: 'Khoa học', score: '8', isGrade: false },
      { name: 'Giáo dục thể chất', score: 'CĐ', isGrade: true },
      { name: 'Hoạt động trải nghiệm', score: 'Đ', isGrade: true },
    ],
  },
  {
    id: 4,
    studentId: '792069126679',
    name: 'Nguyễn Đức Anh',
    className: '5A1',
    initialAcademicResult: 'Chưa đạt',
    initialConductResult: 'Tốt',
    category: 'Thi lại',
    subjects: [
       { name: 'Lịch sử và Địa lí', score: '', isGrade: false },
    ],
  },
];


const GradebookReExaminationView: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [students, setStudents] = useState(initialStudentsData);

    const handleScoreChange = (studentId: number, subjectName: string, newScore: string) => {
        setStudents(prevStudents =>
            prevStudents.map(student => {
                if (student.id === studentId) {
                    const updatedSubjects = student.subjects.map(subject =>
                        subject.name === subjectName ? { ...subject, score: newScore } : subject
                    );
                    return { ...student, subjects: updatedSubjects };
                }
                return student;
            })
        );
    };

    const getFinalStatus = (student: ReExamStudent) => {
      const anyScoreEntered = student.subjects.some(s => s.score !== '');
      if (anyScoreEntered) {
        return { academic: 'Đạt', promotion: 'Lên lớp' };
      }
      return { academic: '...', promotion: '...' };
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
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm font-semibold hover:bg-slate-700 rounded-lg">
                            Quản lý theo lớp học
                        </a>
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm font-semibold bg-slate-700 text-white rounded-lg">
                            Thi lại và xét lên lớp
                        </a>
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm font-semibold hover:bg-slate-700 rounded-lg">
                            Tổng hợp kết quả sau thi lại
                        </a>
                    </nav>
                </aside>
                
                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    <main className="flex-1 overflow-y-auto p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-800">Thi lại và xét lên lớp - Lớp 5A1</h1>
                                <p className="text-slate-500 mt-1">Cập nhật kết quả thi lại và rèn luyện hè cho học sinh</p>
                            </div>
                             <div className="flex items-center space-x-2 flex-shrink-0">
                                <button onClick={onClose} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                                    <ArrowLeftIcon className="w-4 h-4" />
                                    <span>Quay lại trang chủ</span>
                                </button>
                                <button className="px-4 py-2 bg-red-600 text-white font-semibold rounded-md text-sm shadow-sm hover:bg-red-700">Chốt kết quả</button>
                                <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md text-sm shadow-sm hover:bg-blue-700">Lưu</button>
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg shadow-sm">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-slate-600 border-collapse">
                                    <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                                        <tr className="[&>th]:font-bold [&>th]:px-3 [&>th]:py-3 [&>th]:border [&>th]:border-slate-200 [&>th]:align-middle [&>th]:text-center">
                                            <th className="w-64">Thông tin học sinh</th>
                                            <th className="w-52">Kết quả ban đầu</th>
                                            <th className="w-64">Nội dung thi lại/Rèn luyện</th>
                                            <th className="w-40">Cập nhật kết quả</th>
                                            <th className="w-52">Tổng kết sau cùng</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200 bg-white">
                                        {students.map((student) => {
                                            const finalStatus = getFinalStatus(student);
                                            return (
                                                <React.Fragment key={student.id}>
                                                    {student.subjects.map((subject, subjectIndex) => (
                                                        <tr key={`${student.id}-${subject.name}`} className="hover:bg-slate-50">
                                                            {subjectIndex === 0 && (
                                                                <>
                                                                    <td rowSpan={student.subjects.length} className="px-4 py-3 border border-slate-200 align-top">
                                                                        <p><span className="font-semibold">Mã số HS:</span> {student.studentId}</p>
                                                                        <p><span className="font-semibold">Tên học sinh:</span> <span className="font-bold text-slate-800">{student.name}</span></p>
                                                                        <p><span className="font-semibold">Lớp:</span> {student.className}</p>
                                                                    </td>
                                                                    <td rowSpan={student.subjects.length} className="px-4 py-3 border border-slate-200 align-top">
                                                                        <p><span className="font-semibold">Kết quả học tập:</span> <span className="text-red-600 font-bold">{student.initialAcademicResult}</span></p>
                                                                        <p><span className="font-semibold">Kết quả rèn luyện:</span> <span className="text-green-600 font-bold">{student.initialConductResult}</span></p>
                                                                        <p><span className="font-semibold">Thuộc diện:</span> <span className="text-blue-600 font-bold">{student.category}</span></p>
                                                                    </td>
                                                                </>
                                                            )}
                                                            <td className="px-4 py-3 border border-slate-200 align-middle">{subject.name}</td>
                                                            <td className="px-2 py-1 border border-slate-200 align-middle text-center">
                                                                {subject.isGrade ? (
                                                                    <select
                                                                        value={subject.score}
                                                                        onChange={(e) => handleScoreChange(student.id, subject.name, e.target.value)}
                                                                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
                                                                    >
                                                                        <option value=""></option>
                                                                        <option value="Đ">Đ</option>
                                                                        <option value="CĐ">CĐ</option>
                                                                    </select>
                                                                ) : (
                                                                    <input
                                                                        type="number"
                                                                        value={subject.score}
                                                                        onChange={(e) => handleScoreChange(student.id, subject.name, e.target.value)}
                                                                        className="w-full p-2 border border-slate-300 rounded-md text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                                    />
                                                                )}
                                                            </td>
                                                            {subjectIndex === 0 && (
                                                                <td rowSpan={student.subjects.length} className="px-4 py-3 border border-slate-200 align-top">
                                                                    <p><span className="font-semibold">Kết quả học tập:</span> <span className={`font-bold ${finalStatus.academic === 'Đạt' ? 'text-green-600' : 'text-red-600'}`}>{finalStatus.academic}</span></p>
                                                                    <p><span className="font-semibold">Kết quả rèn luyện:</span> <span className="text-green-600 font-bold">{student.initialConductResult}</span></p>
                                                                    <p><span className="font-semibold">Xét lên lớp:</span> <span className={`font-bold ${finalStatus.promotion === 'Lên lớp' ? 'text-green-600' : 'text-red-600'}`}>{finalStatus.promotion}</span></p>
                                                                </td>
                                                            )}
                                                        </tr>
                                                    ))}
                                                </React.Fragment>
                                            )
                                        })}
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

export default GradebookReExaminationView;