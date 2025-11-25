import React, { useState, useMemo, useEffect, useContext, createContext } from 'react';
import { Department, Teacher, Student, Expense, EnrollmentType, Enrollment, User, UserRole, UserPermissions } from './types';
import { DashboardIcon, DepartmentIcon, TeacherIcon, StudentIcon, ExpenseIcon, AccountingIcon, LogoutIcon, LogoIcon, SettingsIcon, HamburgerIcon, ExportIcon, ChartPieIcon, UsersIcon, SunIcon, MoonIcon, DocumentReportIcon, CloudDownloadIcon, CloudUploadIcon } from './components/icons';

// --- Internationalization (i18n) Setup ---

type Language = 'ku' | 'en';

const translations = {
    ku: {
        // Auth
        login: 'چوونەژوورەوە',
        username: 'ناوی بەکارهێنەر',
        password: 'وشەی نهێنی',
        loginButton: 'چوونەژوورەوە',
        welcome: 'بەخێربێیت',
        admin: 'بەڕێوەبەر',
        logout: 'چوونەدەرەوە',
        logoutConfirmation: 'دڵنیایی چوونەدەرەوە',
        logoutMessage: 'ئایا دڵنیایت دەتەوێت بچیتە دەرەوە؟',
        yesLogout: 'بەڵێ، دەچمە دەرەوە',
        loginFailed: 'ناوی بەکارهێنەر یان وشەی نهێنی هەڵەیە',
        
        // Menu
        dashboard: 'داشبۆرد',
        departments: 'بەشەکان',
        teachers: 'مامۆستایان',
        students: 'خوێندکاران',
        expenses: 'خەرجییەکان',
        accounting: 'ژمێریاری',
        settings: 'ڕێکخستنەکان',
        users: 'بەکارهێنەران',
        reportsPage: 'ڕاپۆرتەکان',

        // Dashboard
        totalStudents: 'کۆی گشتی خوێندکاران',
        totalTeachers: 'کۆی گشتی مامۆستایان',
        vipStudents: 'خوێندکارانی VIP',
        normalStudents: 'خوێندکارانی ئاسایی',

        // Departments
        addDepartment: 'زیادکردنی بەش',
        newDepartmentName: 'ناوی بەشی نوێ',
        add: 'زیادکردن',
        departmentList: 'لیستی بەشەکان',
        delete: 'سڕینەوە',
        deleteConfirmation: 'دڵنیایی سڕینەوە',
        deleteDepartmentMsg: 'ئایا دڵنیایت لە سڕینەوەی بەشی',
        cannotDeleteDep: 'ناتوانیت ئەم بەشە بسڕیتەوە چونکە خوێندکار یان مامۆستای بۆ دیاریکراوە.',
        yesDelete: 'بەڵێ، بیسڕەوە',
        cancel: 'پەشیمانبوونەوە',
        save: 'پاشەکەوتکردن',
        edit: 'دەستکاری',
        actions: 'کردارەکان',

        // Teachers
        addTeacher: 'زیادکردنی مامۆستا',
        addTeacherForm: 'فۆرمی زیادکردنی مامۆستا',
        fullName: 'ناوی تەواو',
        phone: 'ژمارە مۆبایل',
        address: 'ناونیشان',
        department: 'بەش',
        hourlyRate: 'نرخی کاتژمێر',
        profilePicture: 'وێنەی کەسی',
        selectDepartment: 'بەشێک هەڵبژێرە',
        teacherList: 'لیستی مامۆستایان',
        searchTeacherPlaceholder: 'گەڕان بەدوای مامۆستا (ناو، ژمارە مۆبایل، ناونیشان)...',
        teacherDetails: 'زانیاری مامۆستا',
        deleteTeacherMsg: 'ئایا دڵنیایت لە سڕینەوەی',
        editTeacher: 'دەستکاریکردنی زانیاری مامۆستا',
        fillAllFields: 'تکایە هەموو خانەکان پڕبکەرەوە.',
        rateMustBePositive: 'نرخی کاتژمێر دەبێت ژمارەیەکی گەورەتر بێت لە سفر.',
        export: 'ئەکسپۆرت',
        close: 'داخستن',
        teacherStats: 'ئاماری مامۆستا',
        incomeGenerated: 'داهاتی گشتی',
        studentDistribution: 'دابەشبوونی خوێندکاران',
        noStudentsYet: 'هیچ خوێندکارێک نییە',

        // Students
        addStudent: 'زیادکردنی خوێندکار',
        addStudentForm: 'فۆرمی زیادکردنی خوێندکار',
        grade: 'پۆل',
        school: 'خوێندنگا',
        enrollmentType: 'جۆری بەشداریکردن',
        price: 'نرخ',
        hours: 'ژمارەی کاتژمێر',
        totalPrice: 'کۆی نرخ',
        teacher: 'مامۆستا',
        teacherName: 'ناوی مامۆستا',
        studentList: 'لیستی خوێندکاران',
        searchStudentPlaceholder: 'گەڕان بەدوای ناوی خوێندکار...',
        allDepartments: 'هەموو بەشەکان',
        allEnrollmentTypes: 'هەموو جۆرەکانی بەشداریکردن',
        studentDetails: 'زانیاری خوێندکار',
        editStudent: 'دەستکاریکردنی زانیاری خوێندکار',
        deleteStudentMsg: 'ئایا دڵنیایت لە سڕینەوەی خوێندکار',
        fillMainFields: 'تکایە خانە سەرەکییەکان پڕبکەرەوە (ناوی تەواو، مۆبایل).',
        enterValidHours: 'تکایە ژمارەی کاتژمێرەکان بە دروستی بنووسە.',
        enterValidPrice: 'تکایە نرخ بە دروستی بنووسە.',
        dinar: 'دینار',
        notSpecified: 'دیارینەکراوە',
        courses: 'وانەکان (خولەکان)',
        addCourse: 'زیادکردنی وانە',
        noCoursesAdded: 'هیچ وانەیەک زیادنەکراوە.',
        courseAdded: 'وانەکە زیادکرا',
        courseAlreadyAdded: 'ئەم وانەیە پێشتر زیادکراوە',
        remove: 'لابردن',
        enrollments: 'بەشداریکردنەکان',
        
        // Expenses & Reports
        addExpense: 'زیادکردنی خەرجی',
        editExpense: 'دەستکاریکردنی خەرجی',
        addExpenseForm: 'فۆرمی زیادکردنی خەرجی',
        description: 'ڕوونکردنەوە',
        amount: 'بڕی پارە',
        spentBy: 'لەلایەن کێوە',
        spentByShort: 'لەلایەن',
        date: 'بەروار',
        expensesReport: 'ڕاپۆرتی مانگانەی خەرجی',
        printReport: 'پرینتی ڕاپۆرت',
        deleteExpenseMsg: 'ئایا دڵنیایت لە سڕینەوەی',
        reports: 'ڕاپۆرتەکان',
        category: 'جۆر',
        selectCategory: 'جۆرێک هەڵبژێرە',
        rent: 'کرێ',
        salaries: 'موچە',
        supplies: 'پێداویستی',
        utilities: 'ئاو و کارەبا',
        maintenance: 'چاککردنەوە',
        advertising: 'ڕیکلام',
        other: 'هیتر',
        monthlyReport: 'ڕاپۆرتی مانگانە',
        yearlyReport: 'ڕاپۆرتی ساڵانە',
        allYear: 'هەموو ساڵەکە',
        selectYear: 'ساڵ هەڵبژێرە',
        selectMonth: 'مانگ هەڵبژێرە',
        spendingTrend: 'ڕەوتی خەرجییەکان',
        spendingByCategory: 'خەرجی بەپێی جۆر',
        listView: 'لیست',
        reportsView: 'ڕاپۆرت',
        
        // Months
        jan: 'کانوونی دووەم',
        feb: 'شوبات',
        mar: 'ئازار',
        apr: 'نیسان',
        may: 'ئایار',
        jun: 'حوزەیران',
        jul: 'تەمموز',
        aug: 'ئاب',
        sep: 'ئەیلوول',
        oct: 'تشرینی یەکەم',
        nov: 'تشرینی دووەم',
        dec: 'کانوونی یەکەم',

        // Accounting
        totalIncome: 'کۆی داهات',
        totalExpenses: 'کۆی خەرجی',
        netProfit: 'قازانجی پوخت',
        startDate: 'لە بەرواری',
        endDate: 'تا بەرواری',
        filter: 'فیلتەر',
        clearFilter: 'لابردنی فیلتەر',
        
        // Settings
        systemName: 'ناوی سیستەم',
        logo: 'لۆگۆ',
        settingsSaved: 'ڕێکخستنەکان پاشەکەوتکران!',
        theme: 'ڕووکار',
        light: 'ڕۆشن',
        dark: 'تاریک',
        backup: 'باک ئەپ',
        downloadBackup: 'داگرتنی داتا',
        restoreBackup: 'گەڕاندنەوەی داتا',
        restoreWarning: 'ئاگاداربە: گەڕاندنەوەی داتا دەبێتە هۆی سڕینەوەی داتای ئێستا!',
        backupCreated: 'باک ئەپ دروستکرا!',
        restoreSuccess: 'داتا بە سەرکەوتوویی گەڕێندرایەوە!',
        invalidFile: 'فایلەکە نادروستە',

        // Users
        addUser: 'زیادکردنی بەکارهێنەر',
        editUser: 'دەستکاریکردنی بەکارهێنەر',
        userList: 'لیستی بەکارهێنەران',
        role: 'ڕۆڵ',
        manager: 'بەڕێوەبەر',
        permissions: 'دەسەڵاتەکان',
        selectAll: 'هەمووی',
        deleteUserMsg: 'ئایا دڵنیایت لە سڕینەوەی بەکارهێنەر',
        cannotDeleteSelf: 'ناتوانیت خۆت بسڕیتەوە.',
        userAdded: 'بەکارهێنەر زیادکرا',
        userUpdated: 'بەکارهێنەر نوێکرایەوە',
        usernameExists: 'ئەم ناوی بەکارهێنەرە بوونی هەیە',

        // Reports Page
        teacherReport: 'ڕاپۆرتی مامۆستا',
        studentReport: 'ڕاپۆرتی خوێندکار',
        expenseReport: 'ڕاپۆرتی خەرجی',
        selectTeacher: 'مامۆستا هەڵبژێرە',
        print: 'پرینت',
        reportResult: 'ئەنجامی ڕاپۆرت'
    },
    en: {
         // Auth
        login: 'Login',
        username: 'Username',
        password: 'Password',
        loginButton: 'Login',
        welcome: 'Welcome',
        admin: 'Admin',
        logout: 'Logout',
        logoutConfirmation: 'Logout Confirmation',
        logoutMessage: 'Are you sure you want to logout?',
        yesLogout: 'Yes, Logout',
        loginFailed: 'Invalid username or password',
        
        // Menu
        dashboard: 'Dashboard',
        departments: 'Departments',
        teachers: 'Teachers',
        students: 'Students',
        expenses: 'Expenses',
        accounting: 'Accounting',
        settings: 'Settings',
        users: 'Users',
        reportsPage: 'Reports',

        // Dashboard
        totalStudents: 'Total Students',
        totalTeachers: 'Total Teachers',
        vipStudents: 'VIP Students',
        normalStudents: 'Normal Students',

        // Departments
        addDepartment: 'Add Department',
        newDepartmentName: 'New Department Name',
        add: 'Add',
        departmentList: 'Departments List',
        delete: 'Delete',
        deleteConfirmation: 'Delete Confirmation',
        deleteDepartmentMsg: 'Are you sure you want to delete department',
        cannotDeleteDep: 'Cannot delete this department because it is assigned to students or teachers.',
        yesDelete: 'Yes, Delete',
        cancel: 'Cancel',
        save: 'Save',
        edit: 'Edit',
        actions: 'Actions',

        // Teachers
        addTeacher: 'Add Teacher',
        addTeacherForm: 'Add Teacher Form',
        fullName: 'Full Name',
        phone: 'Phone Number',
        address: 'Address',
        department: 'Department',
        hourlyRate: 'Hourly Rate',
        profilePicture: 'Profile Picture',
        selectDepartment: 'Select Department',
        teacherList: 'Teachers List',
        searchTeacherPlaceholder: 'Search teacher (name, phone, address)...',
        teacherDetails: 'Teacher Details',
        deleteTeacherMsg: 'Are you sure you want to delete',
        editTeacher: 'Edit Teacher Details',
        fillAllFields: 'Please fill in all fields.',
        rateMustBePositive: 'Hourly rate must be greater than zero.',
        export: 'Export',
        close: 'Close',
        teacherStats: 'Teacher Statistics',
        incomeGenerated: 'Total Income',
        studentDistribution: 'Student Distribution',
        noStudentsYet: 'No students yet',

        // Students
        addStudent: 'Add Student',
        addStudentForm: 'Add Student Form',
        grade: 'Grade',
        school: 'School',
        enrollmentType: 'Enrollment Type',
        price: 'Price',
        hours: 'Hours',
        totalPrice: 'Total Price',
        teacher: 'Teacher',
        teacherName: 'Teacher Name',
        studentList: 'Students List',
        searchStudentPlaceholder: 'Search student name...',
        allDepartments: 'All Departments',
        allEnrollmentTypes: 'All Enrollment Types',
        studentDetails: 'Student Details',
        editStudent: 'Edit Student Details',
        deleteStudentMsg: 'Are you sure you want to delete student',
        fillMainFields: 'Please fill main fields (Name, Phone).',
        enterValidHours: 'Please enter valid hours.',
        enterValidPrice: 'Please enter valid price.',
        dinar: 'IQD',
        notSpecified: 'N/A',
        courses: 'Courses',
        addCourse: 'Add Course',
        noCoursesAdded: 'No courses added yet.',
        courseAdded: 'Course Added',
        courseAlreadyAdded: 'This course is already added.',
        remove: 'Remove',
        enrollments: 'Enrollments',
        
        // Expenses & Reports
        addExpense: 'Add Expense',
        editExpense: 'Edit Expense',
        addExpenseForm: 'Add Expense Form',
        description: 'Description',
        amount: 'Amount',
        spentBy: 'Spent By (Name)',
        spentByShort: 'Spent By',
        date: 'Date',
        expensesReport: 'Monthly Expenses Report',
        printReport: 'Print Report',
        deleteExpenseMsg: 'Are you sure you want to delete',
        reports: 'Reports',
        category: 'Category',
        selectCategory: 'Select Category',
        rent: 'Rent',
        salaries: 'Salaries',
        supplies: 'Supplies',
        utilities: 'Utilities',
        maintenance: 'Maintenance',
        advertising: 'Advertising',
        other: 'Other',
        monthlyReport: 'Monthly Report',
        yearlyReport: 'Yearly Report',
        allYear: 'All Year',
        selectYear: 'Select Year',
        selectMonth: 'Select Month',
        spendingTrend: 'Spending Trend',
        spendingByCategory: 'Spending by Category',
        listView: 'List',
        reportsView: 'Reports',

        // Months
        jan: 'January',
        feb: 'February',
        mar: 'March',
        apr: 'April',
        may: 'May',
        jun: 'June',
        jul: 'July',
        aug: 'August',
        sep: 'September',
        oct: 'October',
        nov: 'November',
        dec: 'December',

        // Accounting
        totalIncome: 'Total Income',
        totalExpenses: 'Total Expenses',
        netProfit: 'Net Profit',
        startDate: 'From Date',
        endDate: 'To Date',
        filter: 'Filter',
        clearFilter: 'Clear Filter',
        
        // Settings
        systemName: 'System Name',
        logo: 'Logo',
        settingsSaved: 'Settings saved!',
        theme: 'Theme',
        light: 'Light',
        dark: 'Dark',
        backup: 'Backup',
        downloadBackup: 'Download Backup',
        restoreBackup: 'Restore Backup',
        restoreWarning: 'Warning: Restoring data will overwrite your current data!',
        backupCreated: 'Backup created!',
        restoreSuccess: 'Data restored successfully!',
        invalidFile: 'Invalid backup file',

        // Users
        addUser: 'Add User',
        editUser: 'Edit User',
        userList: 'Users List',
        role: 'Role',
        manager: 'Manager',
        permissions: 'Permissions',
        selectAll: 'Select All',
        deleteUserMsg: 'Are you sure you want to delete user',
        cannotDeleteSelf: 'You cannot delete yourself.',
        userAdded: 'User added',
        userUpdated: 'User updated',
        usernameExists: 'Username already exists',
        
         // Reports Page
        teacherReport: 'Teacher Report',
        studentReport: 'Student Report',
        expenseReport: 'Expense Report',
        selectTeacher: 'Select Teacher',
        print: 'Print',
        reportResult: 'Report Result'
    }
};

const LanguageContext = createContext<{
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: keyof typeof translations['ku']) => string;
    dir: 'rtl' | 'ltr';
    translateEnrollment: (type: string) => string;
}>({
    language: 'ku',
    setLanguage: () => {},
    t: (key) => key,
    dir: 'rtl',
    translateEnrollment: (t) => t
});

const useLanguage = () => useContext(LanguageContext);

// Constants
const EXPENSE_CATEGORIES = ['rent', 'salaries', 'supplies', 'utilities', 'maintenance', 'advertising', 'other'];

// Mock Data
const initialDepartments: Department[] = [
    { id: 'dep1', name: 'Math' },
    { id: 'dep2', name: 'Physics' },
    { id: 'dep3', name: 'English' },
];

const initialTeachers: Teacher[] = [
    { id: 't1', fullName: 'Aram Qadir', phone: '07701112233', address: 'Sulaymaniyah', departmentId: 'dep1', hourlyRate: 25000 },
    { id: 't2', fullName: 'Sara Ali', phone: '07504445566', address: 'Erbil', departmentId: 'dep2', hourlyRate: 30000 },
];

const initialStudents: Student[] = [
    { 
        id: 's1', 
        fullName: 'Hawraz Kamaran', 
        phone: '07712345678', 
        address: 'Sulaymaniyah', 
        grade: '11', 
        school: 'Kawa High School', 
        enrollments: [
            { id: 'en1', departmentId: 'dep1', enrollmentType: EnrollmentType.VIP, price: 500000, date: '2024-05-01' }
        ]
    },
    { 
        id: 's2', 
        fullName: 'Narmin Azad', 
        phone: '07519876543', 
        address: 'Sulaymaniyah', 
        grade: '12', 
        school: 'Shirin High School', 
        enrollments: [
            { id: 'en2', departmentId: 'dep1', enrollmentType: EnrollmentType.FullSeason, price: 350000, date: '2024-05-10' }
        ]
    },
    { 
        id: 's3', 
        fullName: 'Rebin Rahman', 
        phone: '07708889900', 
        address: 'Erbil', 
        grade: '10', 
        school: 'Hallo High School', 
        enrollments: [
            { id: 'en3', departmentId: 'dep2', enrollmentType: EnrollmentType.Hourly, price: 0, hours: 4, date: '2024-06-05' }
        ]
    },
];

const initialExpenses: Expense[] = [
    { id: 'e1', description: 'May Rent', amount: 750000, date: '2024-05-01', spentBy: 'Manager', category: 'rent' },
    { id: 'e2', description: 'Office Supplies', amount: 150000, date: '2024-05-15', spentBy: 'Accountant', category: 'supplies' },
    { id: 'e3', description: 'June Rent', amount: 750000, date: '2024-06-01', spentBy: 'Manager', category: 'rent' },
    { id: 'e4', description: 'Electricity Bill', amount: 120000, date: '2024-06-05', spentBy: 'Manager', category: 'utilities' },
    { id: 'e5', description: 'Facebook Ads', amount: 50000, date: '2024-06-10', spentBy: 'Media Team', category: 'advertising' },
    { id: 'e6', description: 'Teacher Salary - Aram', amount: 500000, date: '2024-06-25', spentBy: 'Accountant', category: 'salaries' },
];

const defaultManager: User = {
    id: 'u1',
    username: 'admin',
    password: 'password',
    role: 'manager',
    fullName: 'System Administrator',
    permissions: {
        dashboard: true,
        departments: true,
        teachers: true,
        students: true,
        expenses: true,
        accounting: true,
        settings: true,
    }
};

type Page = 'dashboard' | 'departments' | 'teachers' | 'students' | 'expenses' | 'accounting' | 'settings' | 'users' | 'reports';

// Helper for CSV export
const exportToCSV = (data: Record<string, any>[], headers: { key: string; label: string }[], filename: string) => {
    const BOM = "\uFEFF";
    const csvHeader = headers.map(h => `"${h.label.replace(/"/g, '""')}"`).join(',');
    const csvRows = data.map(row => {
        return headers.map(header => {
            const value = row[header.key];
            const stringValue = value === null || value === undefined ? '' : String(value);
            return `"${stringValue.replace(/"/g, '""')}"`;
        }).join(',');
    });
    const csvString = BOM + [csvHeader, ...csvRows].join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// Helper Components defined outside App to avoid re-renders
const LoginPage: React.FC<{ onLogin: (user: User) => void; logoUrl: string; users: User[] }> = ({ onLogin, logoUrl, users }) => {
    const { t, language, setLanguage } = useLanguage();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            onLogin(user);
        } else {
            setError(t('loginFailed'));
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col justify-center items-center p-4">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-sm text-start">
                <div className="flex justify-end mb-4">
                     <button 
                        onClick={() => setLanguage(language === 'ku' ? 'en' : 'ku')}
                        className="text-sm text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold border dark:border-gray-600 px-2 py-1 rounded"
                    >
                        {language === 'ku' ? 'English' : 'کوردی'}
                    </button>
                </div>
                <div className="flex justify-center mb-6">
                     {logoUrl ? <img src={logoUrl} alt="Logo" className="w-24 h-24 object-contain" /> : <LogoIcon />}
                </div>
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">{t('login')}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="username">
                            {t('username')}
                        </label>
                        <input 
                            className="shadow appearance-none border dark:border-gray-600 rounded w-full py-2 px-3 text-gray-900 dark:text-white bg-white dark:bg-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                            id="username" 
                            type="text" 
                            placeholder={t('username')}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="password">
                            {t('password')}
                        </label>
                        <input 
                            className="shadow appearance-none border dark:border-gray-600 rounded w-full py-2 px-3 text-gray-900 dark:text-white bg-white dark:bg-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" 
                            id="password" 
                            type="password" 
                            placeholder="*************" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {error && <p className="text-red-500 text-xs italic">{error}</p>}
                    </div>
                    <div className="flex items-center justify-between">
                        <button className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full" type="submit">
                            {t('loginButton')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Dashboard: React.FC<{ students: Student[], teachers: Teacher[] }> = ({ students, teachers }) => {
    const { t } = useLanguage();
    const totalStudents = students.length;
    const vipStudents = students.filter(s => s.enrollments.some(e => e.enrollmentType === EnrollmentType.VIP)).length;
    const normalStudents = totalStudents - vipStudents;
    const totalTeachers = teachers.length;

    const stats = [
        { title: t('totalStudents'), value: totalStudents, icon: <StudentIcon/> },
        { title: t('totalTeachers'), value: totalTeachers, icon: <TeacherIcon/> },
        { title: t('vipStudents'), value: vipStudents, icon: <StudentIcon/> },
        { title: t('normalStudents'), value: normalStudents, icon: <StudentIcon/> },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('dashboard')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map(stat => (
                    <div key={stat.title} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
                            <p className="text-3xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
                        </div>
                        <div className="text-indigo-500 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900 p-3 rounded-full">
                           {stat.icon}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const UsersPage: React.FC<{ users: User[], setUsers: React.Dispatch<React.SetStateAction<User[]>>, currentUser: User }> = ({ users, setUsers, currentUser }) => {
    const { t } = useLanguage();
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);
    
    const initialUserState = {
        fullName: '',
        username: '',
        password: '',
        role: 'admin' as UserRole,
        permissions: {
            dashboard: true,
            departments: false,
            teachers: false,
            students: false,
            expenses: false,
            accounting: false,
            settings: false,
        }
    };
    
    const [newUser, setNewUser] = useState(initialUserState);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewUser(prev => ({ ...prev, [name]: value }));
    };

    const handlePermissionChange = (key: keyof UserPermissions) => {
        setNewUser(prev => ({
            ...prev,
            permissions: {
                ...prev.permissions,
                [key]: !prev.permissions[key]
            }
        }));
    };

    const handleAddUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newUser.username || !newUser.password || !newUser.fullName) {
            alert(t('fillAllFields'));
            return;
        }
        if (users.some(u => u.username === newUser.username)) {
            alert(t('usernameExists'));
            return;
        }

        const userToAdd: User = {
            id: `u${Date.now()}`,
            ...newUser,
            role: newUser.role,
            permissions: newUser.role === 'manager' ? {
                dashboard: true, departments: true, teachers: true, students: true,
                expenses: true, accounting: true, settings: true
            } : newUser.permissions
        };
        setUsers(prev => [...prev, userToAdd]);
        setNewUser(initialUserState);
        setShowAddForm(false);
    };

    const handleUpdateUser = (updatedUser: User) => {
         // Force manager permissions
         if (updatedUser.role === 'manager') {
            updatedUser.permissions = {
                dashboard: true, departments: true, teachers: true, students: true,
                expenses: true, accounting: true, settings: true
            };
        }
        setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
        setEditingUser(null);
    };

    const handleConfirmDelete = () => {
        if (!userToDelete) return;
        if (userToDelete.id === currentUser.id) {
            alert(t('cannotDeleteSelf'));
            return;
        }
        setUsers(prev => prev.filter(u => u.id !== userToDelete.id));
        setUserToDelete(null);
    };

    // Components for Edit and Delete Modals
    const EditUserModal: React.FC<{ user: User, onSave: (u: User) => void, onCancel: () => void }> = ({ user, onSave, onCancel }) => {
        const [formData, setFormData] = useState(user);

        const togglePermission = (key: keyof UserPermissions) => {
            setFormData(prev => ({
                ...prev,
                permissions: { ...prev.permissions, [key]: !prev.permissions[key] }
            }));
        };

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-lg text-start">
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('editUser')}</h3>
                    <form onSubmit={e => { e.preventDefault(); onSave(formData); }}>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('username')}</label>
                                <input type="text" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('password')}</label>
                                <input type="text" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('role')}</label>
                                <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value as UserRole})} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                                    <option value="admin">{t('admin')}</option>
                                    <option value="manager">{t('manager')}</option>
                                </select>
                            </div>
                            
                            {formData.role === 'admin' && (
                                <div className="mt-4">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('permissions')}</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {(Object.keys(formData.permissions) as Array<keyof UserPermissions>).map(key => (
                                            <label key={key} className="flex items-center space-x-2 cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={formData.permissions[key]} 
                                                    onChange={() => togglePermission(key)}
                                                    className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                                />
                                                <span className="text-sm text-gray-700 dark:text-gray-300 ml-2">{t(key as any)}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="mt-6 flex justify-end gap-2">
                            <button type="button" onClick={onCancel} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                            <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    const DeleteUserModal = () => {
        if (!userToDelete) return null;
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-start">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{t('deleteConfirmation')}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {t('deleteUserMsg')} "<strong>{userToDelete.username}</strong>"?
                    </p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setUserToDelete(null)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                            {t('cancel')}
                        </button>
                        <button onClick={handleConfirmDelete} className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600">
                            {t('yesDelete')}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div>
            {editingUser && <EditUserModal user={editingUser} onSave={handleUpdateUser} onCancel={() => setEditingUser(null)} />}
            <DeleteUserModal />
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('users')}</h1>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                {!showAddForm ? (
                    <button onClick={() => setShowAddForm(true)} className="bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600">{t('addUser')}</button>
                ) : (
                    <div className="p-4 border dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700">
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{t('addUser')}</h3>
                        <form onSubmit={handleAddUser}>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                    <input type="text" name="fullName" value={newUser.fullName} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('username')}</label>
                                    <input type="text" name="username" value={newUser.username} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('password')}</label>
                                    <input type="text" name="password" value={newUser.password} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('role')}</label>
                                    <select name="role" value={newUser.role} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white">
                                        <option value="admin">{t('admin')}</option>
                                        <option value="manager">{t('manager')}</option>
                                    </select>
                                </div>
                            </div>
                            {newUser.role === 'admin' && (
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('permissions')}</label>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                        {(Object.keys(newUser.permissions) as Array<keyof UserPermissions>).map(key => (
                                            <label key={key} className="flex items-center space-x-2 cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={newUser.permissions[key]} 
                                                    onChange={() => handlePermissionChange(key)}
                                                    className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                                />
                                                <span className="text-sm text-gray-700 dark:text-gray-300 ml-2">{t(key as any)}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setShowAddForm(false)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                                <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                            </div>
                        </form>
                    </div>
                )}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <table className="w-full text-sm text-start text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-start">{t('fullName')}</th>
                            <th className="px-6 py-3 text-start">{t('username')}</th>
                            <th className="px-6 py-3 text-start">{t('role')}</th>
                            <th className="px-6 py-3 text-start">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{user.fullName}</td>
                                <td className="px-6 py-4">{user.username}</td>
                                <td className="px-6 py-4">
                                    {user.role === 'manager' ? (
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            {t('manager')}
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                            </svg>
                                            {t('admin')}
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <button onClick={() => setEditingUser(user)} className="font-medium text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                                            {t('edit')}
                                        </button>
                                        {user.id !== currentUser.id && (
                                            <button onClick={() => setUserToDelete(user)} className="font-medium text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                                                {t('delete')}
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// ... DepartmentsPage, TeachersPage, etc. ...
const DepartmentsPage: React.FC<{ 
    departments: Department[], 
    setDepartments: React.Dispatch<React.SetStateAction<Department[]>>,
    students: Student[],
    teachers: Teacher[]
}> = ({ departments, setDepartments, students, teachers }) => {
    const { t } = useLanguage();
    const [newDepartmentName, setNewDepartmentName] = useState('');
    const [departmentToDelete, setDepartmentToDelete] = useState<Department | null>(null);

    const handleAddDepartment = (e: React.FormEvent) => {
        e.preventDefault();
        if (newDepartmentName.trim()) {
            const newDepartment: Department = {
                id: `dep${Date.now()}`,
                name: newDepartmentName.trim()
            };
            setDepartments(prev => [...prev, newDepartment]);
            setNewDepartmentName('');
        }
    };
    
    const handleAttemptDelete = (department: Department) => {
        const isUsedByStudent = students.some(s => s.enrollments.some(e => e.departmentId === department.id));
        const isUsedByTeacher = teachers.some(t => t.departmentId === department.id);
        
        if (isUsedByStudent || isUsedByTeacher) {
            alert(t('cannotDeleteDep'));
            return;
        }
        setDepartmentToDelete(department);
    };

    const handleConfirmDelete = () => {
        if (!departmentToDelete) return null;
        setDepartments(prev => prev.filter(dep => dep.id !== departmentToDelete.id));
        setDepartmentToDelete(null);
    };

    const ConfirmationModal = () => {
        if (!departmentToDelete) return null;
        
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-start">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{t('deleteConfirmation')}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {t('deleteDepartmentMsg')} "<strong>{departmentToDelete.name}</strong>"?
                    </p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setDepartmentToDelete(null)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                            {t('cancel')}
                        </button>
                        <button onClick={handleConfirmDelete} className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600">
                            {t('yesDelete')}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div>
            <ConfirmationModal />
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('departments')}</h1>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('addDepartment')}</h2>
                <form onSubmit={handleAddDepartment} className="flex flex-col sm:flex-row items-center gap-4">
                    <input
                        type="text"
                        value={newDepartmentName}
                        onChange={(e) => setNewDepartmentName(e.target.value)}
                        placeholder={t('newDepartmentName')}
                        className="flex-grow w-full p-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                    <button type="submit" className="bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600 w-full sm:w-auto">{t('add')}</button>
                </form>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('departmentList')}</h2>
                <ul className="space-y-2">
                    {departments.map(dep => {
                         const studentCount = students.filter(s => s.enrollments.some(e => e.departmentId === dep.id)).length;
                         return (
                            <li key={dep.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md flex justify-between items-center">
                                <div>
                                    <span className="font-medium text-gray-900 dark:text-white">{dep.name}</span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400 mx-2">({studentCount} {t('students')})</span>
                                </div>
                                <button 
                                    onClick={() => handleAttemptDelete(dep)}
                                    className="text-red-500 hover:text-red-700 dark:hover:text-red-400 font-semibold px-3 py-1 rounded-md"
                                >
                                    {t('delete')}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

const TeachersPage: React.FC<{ teachers: Teacher[], setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>, departments: Department[], students: Student[] }> = ({ teachers, setTeachers, departments, students }) => {
    const { t, translateEnrollment } = useLanguage();
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewingTeacher, setViewingTeacher] = useState<Teacher | null>(null);
    const [teacherToDelete, setTeacherToDelete] = useState<Teacher | null>(null);
    const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
    const [newTeacher, setNewTeacher] = useState({
        fullName: '',
        phone: '',
        address: '',
        departmentId: '',
        hourlyRate: '',
        profilePicture: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewTeacher(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target && typeof event.target.result === 'string') {
                    setNewTeacher(prev => ({ ...prev, profilePicture: event.target!.result as string }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddTeacher = (e: React.FormEvent) => {
        e.preventDefault();
        if (newTeacher.fullName && newTeacher.phone && newTeacher.address && newTeacher.departmentId && newTeacher.hourlyRate) {
            const teacherToAdd: Teacher = {
                id: `t${Date.now()}`,
                fullName: newTeacher.fullName,
                phone: newTeacher.phone,
                address: newTeacher.address,
                departmentId: newTeacher.departmentId,
                hourlyRate: parseFloat(newTeacher.hourlyRate),
                profilePicture: newTeacher.profilePicture
            };
            setTeachers(prev => [...prev, teacherToAdd]);
            setNewTeacher({ fullName: '', phone: '', address: '', departmentId: '', hourlyRate: '', profilePicture: '' });
            setShowAddForm(false);
        } else {
            alert(t('fillAllFields'));
        }
    };
    
    const handleConfirmDelete = () => {
        if (!teacherToDelete) return null;
        setTeachers(prev => prev.filter(t => t.id !== teacherToDelete.id));
        setTeacherToDelete(null);
    };

    const handleUpdateTeacher = (updatedTeacher: Teacher) => {
        setTeachers(prev => prev.map(t => t.id === updatedTeacher.id ? updatedTeacher : t));
        setEditingTeacher(null);
    };

    const filteredTeachers = useMemo(() => {
        return teachers.filter(teacher => 
            teacher.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.phone.includes(searchTerm) ||
            teacher.address.toLowerCase().includes(searchTerm)
        );
    }, [teachers, searchTerm]);

    const handleExport = () => {
        const data = filteredTeachers.map(teacher => ({
            fullName: teacher.fullName,
            phone: teacher.phone,
            address: teacher.address,
            department: departments.find(d => d.id === teacher.departmentId)?.name || t('notSpecified'),
            hourlyRate: teacher.hourlyRate
        }));
        const headers = [
            { key: 'fullName', label: t('fullName') },
            { key: 'phone', label: t('phone') },
            { key: 'address', label: t('address') },
            { key: 'department', label: t('department') },
            { key: 'hourlyRate', label: t('hourlyRate') },
        ];
        exportToCSV(data, headers, 'teachers-list');
    };
    
    const TeacherDetailsModal: React.FC<{ teacher: Teacher; departmentName: string; onClose: () => void; }> = ({ teacher, departmentName, onClose }) => {
        // Calculate Statistics
        const teacherEnrollments = useMemo(() => {
            // Get all enrollments that belong to this teacher's department
            return students.flatMap(s => s.enrollments)
                .filter(e => e.departmentId === teacher.departmentId);
        }, [students, teacher.departmentId]);

        const uniqueStudentCount = useMemo(() => {
             const studentIds = students.filter(s => s.enrollments.some(e => e.departmentId === teacher.departmentId)).map(s => s.id);
             return new Set(studentIds).size;
        }, [students, teacher.departmentId]);

        const totalIncome = useMemo(() => {
            return teacherEnrollments.reduce<number>((sum, e) => {
                if (e.enrollmentType === EnrollmentType.Hourly) {
                    return sum + (teacher.hourlyRate * (e.hours || 0));
                }
                return sum + e.price;
            }, 0);
        }, [teacherEnrollments, teacher.hourlyRate]);

        const distribution = useMemo(() => {
            const counts: Record<string, number> = {};
            teacherEnrollments.forEach(e => {
                counts[e.enrollmentType] = (counts[e.enrollmentType] || 0) + 1;
            });
            return counts;
        }, [teacherEnrollments]);

        const totalEnrollments = teacherEnrollments.length;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-2xl text-start max-h-[90vh] overflow-y-auto">
                    <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white border-b dark:border-gray-700 pb-4">{t('teacherDetails')}</h3>
                    
                    {/* Profile Header */}
                    <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                        <div className="flex-shrink-0">
                            {teacher.profilePicture ? (
                                <img src={teacher.profilePicture} alt={teacher.fullName} className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500 shadow-lg" />
                            ) : (
                                <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center border-4 border-gray-300 dark:border-gray-600 shadow-lg">
                                     <span className="text-4xl text-gray-400">?</span>
                                </div>
                            )}
                        </div>
                        <div className="flex-grow text-center md:text-start space-y-2">
                             <h4 className="text-2xl font-bold text-gray-900 dark:text-white">{teacher.fullName}</h4>
                             <p className="text-gray-600 dark:text-gray-300 flex items-center justify-center md:justify-start gap-2">
                                <DepartmentIcon /> {departmentName}
                             </p>
                             <p className="text-gray-600 dark:text-gray-300">{teacher.phone}</p>
                             <div className="inline-block bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-sm font-medium px-3 py-1 rounded-full">
                                {t('hourlyRate')}: {teacher.hourlyRate.toLocaleString()} {t('dinar')}
                             </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{t('teacherStats')}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border dark:border-gray-600 flex items-center gap-4">
                            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                                <StudentIcon />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('totalStudents')}</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">{uniqueStudentCount}</p>
                            </div>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border dark:border-gray-600 flex items-center gap-4">
                            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{t('incomeGenerated')}</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">{totalIncome.toLocaleString()} {t('dinar')}</p>
                            </div>
                        </div>
                    </div>

                    {/* Distribution Chart */}
                    <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{t('studentDistribution')}</h4>
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border dark:border-gray-600">
                        {totalEnrollments > 0 ? (
                            <div className="space-y-3">
                                {Object.entries(distribution).map(([type, count]) => {
                                    const percentage = Math.round((count / totalEnrollments) * 100);
                                    return (
                                        <div key={type}>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-700 dark:text-gray-300">{translateEnrollment(type)}</span>
                                                <span className="text-gray-900 dark:text-white font-medium">{count} ({percentage}%)</span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                                                <div 
                                                    className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" 
                                                    style={{ width: `${percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-gray-500 dark:text-gray-400 text-center italic py-4">{t('noStudentsYet')}</p>
                        )}
                    </div>

                    <div className="mt-8 flex justify-end">
                        <button onClick={onClose} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                            {t('close')}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const DeleteConfirmationModal = () => {
        if (!teacherToDelete) return null;
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-start">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{t('deleteConfirmation')}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {t('deleteTeacherMsg')} "<strong>{teacherToDelete.fullName}</strong>"?
                    </p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setTeacherToDelete(null)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                            {t('cancel')}
                        </button>
                        <button onClick={handleConfirmDelete} className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600">
                            {t('yesDelete')}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const EditTeacherModal: React.FC<{ teacher: Teacher, onSave: (teacher: Teacher) => void, onCancel: () => void, departments: Department[] }> = ({ teacher, onSave, onCancel, departments }) => {
        const [formData, setFormData] = useState<Teacher>(teacher);

        const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setFormData(prev => ({ ...prev, [name]: name === 'hourlyRate' ? parseFloat(value) || 0 : value }));
        };
        
        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files && e.target.files[0]) {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (event) => {
                    if (event.target && typeof event.target.result === 'string') {
                        setFormData(prev => ({ ...prev, profilePicture: event.target!.result as string }));
                    }
                };
                reader.readAsDataURL(file);
            }
        };

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (formData.hourlyRate <= 0) {
                alert(t('rateMustBePositive'));
                return;
            }
            onSave(formData);
        };

        return (
             <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-2xl text-start">
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('editTeacher')}</h3>
                     <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2 flex justify-center mb-4">
                                <div className="relative group">
                                    {formData.profilePicture ? (
                                        <img src={formData.profilePicture} alt="Profile" className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500" />
                                    ) : (
                                        <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-gray-400 text-3xl">?</div>
                                    )}
                                    <label className="absolute bottom-0 right-0 bg-indigo-500 text-white p-1 rounded-full cursor-pointer shadow-lg hover:bg-indigo-600">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                    </label>
                                </div>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phone')}</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('address')}</label>
                                <input type="text" name="address" value={formData.address} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('hourlyRate')}</label>
                                <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" min="1" required />
                            </div>
                             <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('department')}</label>
                                <select name="departmentId" value={formData.departmentId} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md shadow-sm" required>
                                    <option value="">{t('selectDepartment')}</option>
                                    {departments.map(dep => (
                                        <option key={dep.id} value={dep.id}>{dep.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end gap-2">
                            <button type="button" onClick={onCancel} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                            <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    return (
         <div>
            {viewingTeacher && (
                <TeacherDetailsModal 
                    teacher={viewingTeacher} 
                    departmentName={departments.find(d => d.id === viewingTeacher.departmentId)?.name || t('notSpecified')}
                    onClose={() => setViewingTeacher(null)} 
                />
            )}
            {editingTeacher && (
                <EditTeacherModal
                    teacher={editingTeacher}
                    onSave={handleUpdateTeacher}
                    onCancel={() => setEditingTeacher(null)}
                    departments={departments}
                />
            )}
            <DeleteConfirmationModal />
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('teachers')}</h1>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-4">
                    {!showAddForm ? (
                        <button onClick={() => setShowAddForm(true)} className="bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600">{t('addTeacher')}</button>
                    ) : (
                         <div></div>
                    )}
                    <button onClick={handleExport} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center gap-2">
                         <ExportIcon />
                         <span>{t('export')}</span>
                    </button>
                </div>
                
                {showAddForm && (
                    <div className="mb-6 p-4 border dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700">
                        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('addTeacherForm')}</h3>
                        <form onSubmit={handleAddTeacher}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                    <input type="text" name="fullName" value={newTeacher.fullName} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder={t('fullName')} required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phone')}</label>
                                    <input type="text" name="phone" value={newTeacher.phone} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder="07XXXXXXXXX" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('address')}</label>
                                    <input type="text" name="address" value={newTeacher.address} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder={t('address')} required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('hourlyRate')}</label>
                                    <input type="number" name="hourlyRate" value={newTeacher.hourlyRate} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder="25000" required />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('department')}</label>
                                    <select name="departmentId" value={newTeacher.departmentId} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 bg-white dark:bg-gray-600 text-gray-900 dark:text-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required>
                                        <option value="">{t('selectDepartment')}</option>
                                        {departments.map(dep => (
                                            <option key={dep.id} value={dep.id}>{dep.name}</option>
                                        ))}
                                    </select>
                                </div>
                                 <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('profilePicture')}</label>
                                    <div className="mt-1 flex items-center gap-4">
                                        <input type="file" accept="image/*" onChange={handleFileChange} className="block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 dark:file:bg-indigo-900 file:text-indigo-700 dark:file:text-indigo-300 hover:file:bg-indigo-100 dark:hover:file:bg-indigo-800" />
                                        {newTeacher.profilePicture && <img src={newTeacher.profilePicture} alt="Preview" className="w-12 h-12 rounded-full object-cover border border-gray-300" />}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => { setShowAddForm(false); setNewTeacher({ fullName: '', phone: '', address: '', departmentId: '', hourlyRate: '', profilePicture: '' }); }} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                                <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                            </div>
                        </form>
                    </div>
                )}

                 <div className="mb-4 p-4 border dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700">
                    <input
                        type="text"
                        placeholder={t('searchTeacherPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="p-2 border dark:border-gray-500 rounded-md w-full bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                    />
                </div>

                 <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('teacherList')}</h2>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-start text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-start">{t('fullName')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('phone')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('department')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('hourlyRate')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTeachers.map(teacher => (
                                <tr key={teacher.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer" onClick={() => setViewingTeacher(teacher)}>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap flex items-center gap-3">
                                        {teacher.profilePicture ? (
                                            <img src={teacher.profilePicture} alt={teacher.fullName} className="w-8 h-8 rounded-full object-cover" />
                                        ) : (
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-300 text-xs font-bold">
                                                {teacher.fullName.charAt(0)}
                                            </div>
                                        )}
                                        {teacher.fullName}
                                    </td>
                                    <td className="px-6 py-4">{teacher.phone}</td>
                                    <td className="px-6 py-4">{departments.find(d => d.id === teacher.departmentId)?.name || t('notSpecified')}</td>
                                    <td className="px-6 py-4">{teacher.hourlyRate.toLocaleString()} {t('dinar')}</td>
                                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                        <div className="flex items-center gap-4">
                                            <button 
                                                onClick={() => setEditingTeacher(teacher)} 
                                                className="font-medium text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                                            >
                                                {t('edit')}
                                            </button>
                                            <button 
                                                onClick={() => setTeacherToDelete(teacher)} 
                                                className="font-medium text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                                            >
                                                {t('delete')}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const StudentsPage: React.FC<{ students: Student[], setStudents: React.Dispatch<React.SetStateAction<Student[]>>, teachers: Teacher[], departments: Department[] }> = ({ students, setStudents, teachers, departments }) => {
    const { t, translateEnrollment } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [selectedEnrollmentType, setSelectedEnrollmentType] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
    const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

    // State for adding new student
    const initialStudentState = {
        fullName: '',
        phone: '',
        address: '',
        grade: '',
        school: '',
        profilePicture: ''
    };
    const [newStudent, setNewStudent] = useState(initialStudentState);
    const [enrollmentsBuffer, setEnrollmentsBuffer] = useState<Enrollment[]>([]);

    // State for current enrollment being added
    const [currentEnrollment, setCurrentEnrollment] = useState<{
        departmentId: string;
        enrollmentType: EnrollmentType;
        price: string;
        hours: string;
        date: string;
    }>({
        departmentId: '',
        enrollmentType: EnrollmentType.VIP,
        price: '',
        hours: '',
        date: new Date().toISOString().split('T')[0]
    });

    const getTeacherName = (departmentId: string) => {
        return teachers.find(t => t.departmentId === departmentId)?.fullName || t('notSpecified');
    };
    
    // Calculate total price for a student across all enrollments
    const calculateStudentTotalPrice = (enrollments: Enrollment[]) => {
        return enrollments.reduce<number>((total, enrollment) => {
            if (enrollment.enrollmentType === EnrollmentType.Hourly) {
                const teacher = teachers.find(t => t.departmentId === enrollment.departmentId);
                const rate = teacher ? teacher.hourlyRate : 0;
                const hours = enrollment.hours || 0;
                return total + (rate * hours);
            }
            return total + enrollment.price;
        }, 0);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewStudent(prev => ({ ...prev, [name]: value }));
    };

    const handleEnrollmentInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setCurrentEnrollment(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target && typeof event.target.result === 'string') {
                    setNewStudent(prev => ({ ...prev, profilePicture: event.target!.result as string }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddEnrollment = () => {
        const { departmentId, enrollmentType, price, hours, date } = currentEnrollment;

        if (!departmentId) {
            alert(t('selectDepartment'));
            return;
        }

        if (enrollmentsBuffer.some(e => e.departmentId === departmentId)) {
            alert(t('courseAlreadyAdded'));
            return;
        }

        if (enrollmentType === EnrollmentType.Hourly) {
            if (!hours || parseInt(hours, 10) <= 0) {
                alert(t('enterValidHours'));
                return;
            }
        } else {
            if (!price || parseFloat(price) <= 0) {
                alert(t('enterValidPrice'));
                return;
            }
        }

        const newEnrollment: Enrollment = {
            id: `en${Date.now()}`,
            departmentId,
            enrollmentType,
            price: enrollmentType === EnrollmentType.Hourly ? 0 : parseFloat(price),
            hours: enrollmentType === EnrollmentType.Hourly ? parseInt(hours, 10) : undefined,
            date: date || new Date().toISOString().split('T')[0]
        };

        setEnrollmentsBuffer(prev => [...prev, newEnrollment]);
        setCurrentEnrollment({
            departmentId: '',
            enrollmentType: EnrollmentType.VIP,
            price: '',
            hours: '',
            date: new Date().toISOString().split('T')[0]
        });
    };

    const handleRemoveEnrollment = (id: string) => {
        setEnrollmentsBuffer(prev => prev.filter(e => e.id !== id));
    };

    const handleAddStudent = (e: React.FormEvent) => {
        e.preventDefault();
        const { fullName, phone } = newStudent;
        
        if (!fullName || !phone) {
            alert(t('fillMainFields'));
            return;
        }

        if (enrollmentsBuffer.length === 0) {
            if(!window.confirm(t('noCoursesAdded') + " " + t('save') + "?")) {
                return;
            }
        }

        const studentToAdd: Student = {
            id: `s${Date.now()}`,
            fullName: newStudent.fullName,
            phone: newStudent.phone,
            address: newStudent.address,
            grade: newStudent.grade,
            school: newStudent.school,
            profilePicture: newStudent.profilePicture,
            enrollments: enrollmentsBuffer
        };

        setStudents(prev => [...prev, studentToAdd]);
        setNewStudent(initialStudentState);
        setEnrollmentsBuffer([]);
        setShowAddForm(false);
    };

    const handleUpdateStudent = (updatedStudent: Student) => {
        setStudents(prevStudents => 
            prevStudents.map(student => 
                student.id === updatedStudent.id ? updatedStudent : student
            )
        );
        setEditingStudent(null);
    };

    const handleConfirmDelete = () => {
        if (!studentToDelete) return;
        setStudents(prev => prev.filter(s => s.id !== studentToDelete.id));
        setStudentToDelete(null);
    };

    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const nameMatch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase());
            // Check if student is enrolled in selected department
            const departmentMatch = selectedDepartment 
                ? student.enrollments.some(e => e.departmentId === selectedDepartment) 
                : true;
            // Check if student has enrollment of selected type
            const enrollmentMatch = selectedEnrollmentType 
                ? student.enrollments.some(e => e.enrollmentType === selectedEnrollmentType) 
                : true;
            return nameMatch && departmentMatch && enrollmentMatch;
        });
    }, [students, searchTerm, selectedDepartment, selectedEnrollmentType]);

    const handleExport = () => {
        // Flattening enrollments to one row per enrollment for CSV is usually best for analysis
        const data: any[] = [];
        
        filteredStudents.forEach(s => {
            if (s.enrollments.length === 0) {
                 data.push({
                    fullName: s.fullName,
                    phone: s.phone,
                    address: s.address || '',
                    grade: s.grade || '',
                    school: s.school || '',
                    department: t('notSpecified'),
                    teacher: t('notSpecified'),
                    enrollmentType: t('notSpecified'),
                    price: 0
                });
            } else {
                s.enrollments.forEach(e => {
                    const teacher = teachers.find(t => t.departmentId === e.departmentId);
                    const calculatedPrice = e.enrollmentType === EnrollmentType.Hourly 
                        ? (teacher ? teacher.hourlyRate * (e.hours || 0) : 0) 
                        : e.price;
                        
                    data.push({
                        fullName: s.fullName,
                        phone: s.phone,
                        address: s.address || '',
                        grade: s.grade || '',
                        school: s.school || '',
                        department: departments.find(d => d.id === e.departmentId)?.name || t('notSpecified'),
                        teacher: teacher?.fullName || t('notSpecified'),
                        enrollmentType: translateEnrollment(e.enrollmentType),
                        price: calculatedPrice
                    });
                });
            }
        });
        
        const headers = [
            { key: 'fullName', label: t('fullName') },
            { key: 'phone', label: t('phone') },
            { key: 'address', label: t('address') },
            { key: 'grade', label: t('grade') },
            { key: 'school', label: t('school') },
            { key: 'department', label: t('department') },
            { key: 'teacher', label: t('teacher') },
            { key: 'enrollmentType', label: t('enrollmentType') },
            { key: 'price', label: t('price') },
        ];
        exportToCSV(data, headers, 'students-list');
    };
    
    const StudentDetailsModal: React.FC<{ student: Student; onClose: () => void; }> = ({ student, onClose }) => {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-4xl text-start max-h-[90vh] overflow-y-auto">
                    <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{t('studentDetails')}</h3>
                    <div className="flex items-center justify-center mb-6">
                        {student.profilePicture ? (
                            <img src={student.profilePicture} alt={student.fullName} className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500" />
                        ) : (
                            <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center border-4 border-gray-300 dark:border-gray-600">
                                 <span className="text-4xl text-gray-400">?</span>
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('fullName')}</p>
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">{student.fullName}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('phone')}</p>
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">{student.phone}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('address')}</p>
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">{student.address || t('notSpecified')}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('grade')}</p>
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">{student.grade || t('notSpecified')}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{t('school')}</p>
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">{student.school || t('notSpecified')}</p>
                        </div>
                    </div>

                    <h4 className="text-xl font-bold mb-4 text-gray-800 dark:text-white border-b dark:border-gray-700 pb-2">{t('courses')}</h4>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-start text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-start">{t('department')}</th>
                                    <th scope="col" className="px-6 py-3 text-start">{t('enrollmentType')}</th>
                                    <th scope="col" className="px-6 py-3 text-start">{t('teacherName')}</th>
                                    <th scope="col" className="px-6 py-3 text-start">{t('price')}</th>
                                    <th scope="col" className="px-6 py-3 text-start">{t('date')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {student.enrollments.map(enrollment => {
                                     const teacher = teachers.find(t => t.departmentId === enrollment.departmentId);
                                     let priceDisplay = '';
                                     if (enrollment.enrollmentType === EnrollmentType.Hourly) {
                                        const rate = teacher ? teacher.hourlyRate : 0;
                                        const hours = enrollment.hours || 0;
                                        priceDisplay = `${(rate * hours).toLocaleString()} ${t('dinar')} (${hours}h)`;
                                     } else {
                                        priceDisplay = `${enrollment.price.toLocaleString()} ${t('dinar')}`;
                                     }

                                    return (
                                        <tr key={enrollment.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                {departments.find(d => d.id === enrollment.departmentId)?.name}
                                            </td>
                                            <td className="px-6 py-4">{translateEnrollment(enrollment.enrollmentType)}</td>
                                            <td className="px-6 py-4">{teacher?.fullName || t('notSpecified')}</td>
                                            <td className="px-6 py-4">{priceDisplay}</td>
                                            <td className="px-6 py-4">{enrollment.date}</td>
                                        </tr>
                                    );
                                })}
                                <tr className="bg-gray-50 dark:bg-gray-700 font-bold">
                                    <td colSpan={4} className="px-6 py-4 text-end">{t('totalPrice')}:</td>
                                    <td className="px-6 py-4 text-gray-900 dark:text-white">{calculateStudentTotalPrice(student.enrollments).toLocaleString()} {t('dinar')}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-8 flex justify-end">
                        <button onClick={onClose} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                            {t('close')}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const DeleteConfirmationModal = () => {
        if (!studentToDelete) return null;
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-start">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{t('deleteConfirmation')}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {t('deleteStudentMsg')} "<strong>{studentToDelete.fullName}</strong>"?
                    </p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setStudentToDelete(null)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                            {t('cancel')}
                        </button>
                        <button onClick={handleConfirmDelete} className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600">
                            {t('yesDelete')}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const EditStudentModal: React.FC<{ student: Student, onSave: (student: Student) => void, onCancel: () => void, departments: Department[], teachers: Teacher[] }> = ({ student, onSave, onCancel, departments, teachers }) => {
        const [formData, setFormData] = useState<Student>(student);
        const [enrollmentsBuffer, setEnrollmentsBuffer] = useState<Enrollment[]>(student.enrollments);
        const [currentEnrollment, setCurrentEnrollment] = useState<{
            departmentId: string;
            enrollmentType: EnrollmentType;
            price: string;
            hours: string;
            date: string;
        }>({
            departmentId: '',
            enrollmentType: EnrollmentType.VIP,
            price: '',
            hours: '',
            date: new Date().toISOString().split('T')[0]
        });

        const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setFormData(prev => ({...prev, [name]: value}));
        };
        
        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files && e.target.files[0]) {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (event) => {
                    if (event.target && typeof event.target.result === 'string') {
                        setFormData(prev => ({ ...prev, profilePicture: event.target!.result as string }));
                    }
                };
                reader.readAsDataURL(file);
            }
        };

        const handleEnrollmentInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setCurrentEnrollment(prev => ({ ...prev, [name]: value }));
        };

        const handleAddEnrollment = () => {
            const { departmentId, enrollmentType, price, hours, date } = currentEnrollment;
            if (!departmentId) { alert(t('selectDepartment')); return; }
            if (enrollmentsBuffer.some(e => e.departmentId === departmentId)) { alert(t('courseAlreadyAdded')); return; }

            if (enrollmentType === EnrollmentType.Hourly) {
                if (!hours || parseInt(hours, 10) <= 0) { alert(t('enterValidHours')); return; }
            } else {
                if (!price || parseFloat(price) <= 0) { alert(t('enterValidPrice')); return; }
            }

            const newEnrollment: Enrollment = {
                id: `en${Date.now()}`,
                departmentId,
                enrollmentType,
                price: enrollmentType === EnrollmentType.Hourly ? 0 : parseFloat(price),
                hours: enrollmentType === EnrollmentType.Hourly ? parseInt(hours, 10) : undefined,
                date: date || new Date().toISOString().split('T')[0]
            };

            setEnrollmentsBuffer(prev => [...prev, newEnrollment]);
            setCurrentEnrollment({ departmentId: '', enrollmentType: EnrollmentType.VIP, price: '', hours: '', date: new Date().toISOString().split('T')[0] });
        };

        const handleRemoveEnrollment = (id: string) => {
            setEnrollmentsBuffer(prev => prev.filter(e => e.id !== id));
        };
        
        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            const studentToSave: Student = {
                ...formData,
                enrollments: enrollmentsBuffer
            }
            onSave(studentToSave);
        };

        return (
             <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-4xl text-start max-h-[90vh] overflow-y-auto">
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('editStudent')}</h3>
                     <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="md:col-span-2 flex justify-center mb-4">
                                <div className="relative group">
                                    {formData.profilePicture ? (
                                        <img src={formData.profilePicture} alt="Profile" className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500" />
                                    ) : (
                                        <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-gray-400 text-3xl">?</div>
                                    )}
                                    <label className="absolute bottom-0 right-0 bg-indigo-500 text-white p-1 rounded-full cursor-pointer shadow-lg hover:bg-indigo-600">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                    </label>
                                </div>
                            </div>
                             <div className="md:col-span-1">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div className="md:col-span-1">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phone')}</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div className="md:col-span-1">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('address')}</label>
                                <input type="text" name="address" value={formData.address} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                            </div>
                            <div className="md:col-span-1">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('grade')}</label>
                                <input type="text" name="grade" value={formData.grade} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('school')}</label>
                                <input type="text" name="school" value={formData.school} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                            </div>
                        </div>
                        
                        {/* Enrollment Section in Edit Modal */}
                        <div className="mt-6 border-t dark:border-gray-600 pt-4">
                            <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">{t('courses')}</h4>
                            
                            {/* List of existing enrollments */}
                            <ul className="space-y-2 mb-4">
                                {enrollmentsBuffer.map((enrollment) => (
                                    <li key={enrollment.id} className="flex justify-between items-center p-2 bg-gray-100 dark:bg-gray-600 rounded border dark:border-gray-600">
                                        <span className="text-sm text-gray-700 dark:text-gray-200">
                                            {departments.find(d => d.id === enrollment.departmentId)?.name} - {translateEnrollment(enrollment.enrollmentType)} 
                                            <span className="ml-2 text-gray-500">
                                                ({enrollment.enrollmentType === EnrollmentType.Hourly ? `${enrollment.hours}h` : `${enrollment.price.toLocaleString()} ${t('dinar')}`})
                                                - {enrollment.date}
                                            </span>
                                        </span>
                                        <button type="button" onClick={() => handleRemoveEnrollment(enrollment.id)} className="text-red-500 text-sm">{t('remove')}</button>
                                    </li>
                                ))}
                            </ul>
                            
                            {/* Add New Enrollment Inputs */}
                            <div className="grid grid-cols-1 md:grid-cols-6 gap-2 items-end bg-gray-100 dark:bg-gray-600 p-3 rounded border dark:border-gray-500">
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('department')}</label>
                                    <select name="departmentId" value={currentEnrollment.departmentId} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500 focus:ring-indigo-500">
                                        <option value="">{t('selectDepartment')}</option>
                                        {departments.map(dep => <option key={dep.id} value={dep.id}>{dep.name}</option>)}
                                    </select>
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('enrollmentType')}</label>
                                    <select name="enrollmentType" value={currentEnrollment.enrollmentType} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500 focus:ring-indigo-500">
                                        {Object.values(EnrollmentType).map(type => <option key={type} value={type}>{translateEnrollment(type)}</option>)}
                                    </select>
                                </div>
                                <div className="md:col-span-1">
                                    {currentEnrollment.enrollmentType === EnrollmentType.Hourly ? (
                                         <div>
                                            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('hours')}</label>
                                            <input type="number" name="hours" placeholder="0" value={currentEnrollment.hours} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500"/>
                                         </div>
                                    ) : (
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('price')}</label>
                                            <input type="number" name="price" placeholder="0" value={currentEnrollment.price} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500"/>
                                        </div>
                                    )}
                                </div>
                                 <div className="md:col-span-1">
                                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('date')}</label>
                                    <input type="date" name="date" value={currentEnrollment.date} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500"/>
                                </div>
                                <div className="md:col-span-1">
                                     <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('totalPrice')}</label>
                                     <div className="text-sm font-bold text-gray-800 dark:text-white p-2 bg-white dark:bg-gray-700 rounded border dark:border-gray-500">
                                        {currentEnrollment.enrollmentType === EnrollmentType.Hourly && currentEnrollment.departmentId && currentEnrollment.hours ? (
                                            ((teachers.find(t => t.departmentId === currentEnrollment.departmentId)?.hourlyRate || 0) * parseInt(currentEnrollment.hours || '0')).toLocaleString()
                                        ) : (
                                            currentEnrollment.price ? parseInt(currentEnrollment.price).toLocaleString() : '0'
                                        )}
                                     </div>
                                </div>
                                <div className="md:col-span-1">
                                    <button type="button" onClick={handleAddEnrollment} className="w-full bg-indigo-500 text-white py-2 px-4 rounded text-sm hover:bg-indigo-600 shadow-sm">{t('addCourse')}</button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex justify-end gap-2">
                            <button type="button" onClick={() => { setShowAddForm(false); setNewStudent(initialStudentState); setEnrollmentsBuffer([]); }} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                            <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    return (
        <div>
            {editingStudent && <EditStudentModal student={editingStudent} onSave={handleUpdateStudent} onCancel={() => setEditingStudent(null)} departments={departments} teachers={teachers} />}
            {viewingStudent && (
                 <StudentDetailsModal 
                    student={viewingStudent} 
                    onClose={() => setViewingStudent(null)} 
                />
            )}
            <DeleteConfirmationModal />
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('students')}</h1>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-4">
                    {!showAddForm ? (
                        <button onClick={() => setShowAddForm(true)} className="bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600">{t('addStudent')}</button>
                    ) : (<div></div>)}
                    <button onClick={handleExport} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center gap-2">
                         <ExportIcon />
                         <span>{t('export')}</span>
                    </button>
                </div>

                {showAddForm && (
                     <div className="mb-6 p-4 border dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700">
                        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('addStudentForm')}</h3>
                        <form onSubmit={handleAddStudent}>
                            {/* Student Info Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                    <input type="text" name="fullName" value={newStudent.fullName} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder={t('fullName')} required />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phone')}</label>
                                    <input type="text" name="phone" value={newStudent.phone} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder="07XXXXXXXXX" required />
                                </div>
                                 <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('address')}</label>
                                    <input type="text" name="address" value={newStudent.address} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder={t('address')} />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('grade')}</label>
                                    <input type="text" name="grade" value={newStudent.grade} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder="12" />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('school')}</label>
                                    <input type="text" name="school" value={newStudent.school} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder={t('school')} />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('profilePicture')}</label>
                                    <div className="mt-1 flex items-center gap-4">
                                        <input type="file" accept="image/*" onChange={handleFileChange} className="block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 dark:file:bg-indigo-900 file:text-indigo-700 dark:file:text-indigo-300 hover:file:bg-indigo-100 dark:hover:file:bg-indigo-800" />
                                        {newStudent.profilePicture && <img src={newStudent.profilePicture} alt="Preview" className="w-12 h-12 rounded-full object-cover border border-gray-300" />}
                                    </div>
                                </div>
                            </div>

                            {/* Enrollments Section */}
                            <div className="border-t dark:border-gray-600 pt-4 mb-4">
                                <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">{t('courses')}</h4>
                                
                                {/* Added Courses List */}
                                {enrollmentsBuffer.length > 0 ? (
                                    <ul className="space-y-2 mb-4">
                                        {enrollmentsBuffer.map((enrollment) => (
                                            <li key={enrollment.id} className="flex justify-between items-center p-2 bg-gray-100 dark:bg-gray-600 rounded border dark:border-gray-500">
                                                <span className="text-sm text-gray-800 dark:text-white font-medium">
                                                    {departments.find(d => d.id === enrollment.departmentId)?.name}
                                                    <span className="mx-2 text-gray-500">|</span>
                                                    {translateEnrollment(enrollment.enrollmentType)}
                                                    <span className="mx-2 text-gray-500">|</span>
                                                    <span className="text-indigo-600 dark:text-indigo-300">
                                                        {enrollment.enrollmentType === EnrollmentType.Hourly 
                                                            ? `${enrollment.hours}h` 
                                                            : `${enrollment.price.toLocaleString()} ${t('dinar')}`}
                                                    </span>
                                                    <span className="mx-2 text-gray-500">|</span>
                                                    {enrollment.date}
                                                </span>
                                                <button type="button" onClick={() => handleRemoveEnrollment(enrollment.id)} className="text-red-500 hover:text-red-700 text-sm">{t('remove')}</button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-gray-500 italic mb-4">{t('noCoursesAdded')}</p>
                                )}

                                {/* Add Course Control */}
                                <div className="grid grid-cols-1 md:grid-cols-6 gap-2 items-end bg-gray-100 dark:bg-gray-600 p-3 rounded border dark:border-gray-500">
                                    <div className="md:col-span-1">
                                        <label className="block text-xs font-medium text-gray-500 dark:text-gray-300 mb-1">{t('department')}</label>
                                        <select name="departmentId" value={currentEnrollment.departmentId} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500 focus:ring-indigo-500">
                                            <option value="">{t('selectDepartment')}</option>
                                            {departments.map(dep => <option key={dep.id} value={dep.id}>{dep.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="md:col-span-1">
                                        <label className="block text-xs font-medium text-gray-500 dark:text-gray-300 mb-1">{t('enrollmentType')}</label>
                                        <select name="enrollmentType" value={currentEnrollment.enrollmentType} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500 focus:ring-indigo-500">
                                            {Object.values(EnrollmentType).map(type => <option key={type} value={type}>{translateEnrollment(type)}</option>)}
                                        </select>
                                    </div>
                                    <div className="md:col-span-1">
                                        {currentEnrollment.enrollmentType === EnrollmentType.Hourly ? (
                                             <div>
                                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-300 mb-1">{t('hours')}</label>
                                                <input type="number" name="hours" placeholder="0" value={currentEnrollment.hours} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500"/>
                                             </div>
                                        ) : (
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-300 mb-1">{t('price')}</label>
                                                <input type="number" name="price" placeholder="0" value={currentEnrollment.price} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500"/>
                                            </div>
                                        )}
                                    </div>
                                    <div className="md:col-span-1">
                                        <label className="block text-xs font-medium text-gray-500 dark:text-gray-300 mb-1">{t('date')}</label>
                                        <input type="date" name="date" value={currentEnrollment.date} onChange={handleEnrollmentInputChange} className="w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-500"/>
                                    </div>
                                    <div className="md:col-span-1">
                                         <label className="block text-xs font-medium text-gray-500 dark:text-gray-300 mb-1">{t('totalPrice')}</label>
                                         <div className="text-sm font-bold text-gray-800 dark:text-white p-2 bg-white dark:bg-gray-700 rounded border dark:border-gray-500">
                                            {currentEnrollment.enrollmentType === EnrollmentType.Hourly && currentEnrollment.departmentId && currentEnrollment.hours ? (
                                                ((teachers.find(t => t.departmentId === currentEnrollment.departmentId)?.hourlyRate || 0) * parseInt(currentEnrollment.hours || '0')).toLocaleString()
                                            ) : (
                                                currentEnrollment.price ? parseInt(currentEnrollment.price).toLocaleString() : '0'
                                            )}
                                         </div>
                                    </div>
                                    <div className="md:col-span-1">
                                        <button type="button" onClick={handleAddEnrollment} className="w-full bg-indigo-500 text-white py-2 px-4 rounded text-sm hover:bg-indigo-600 shadow-sm">{t('addCourse')}</button>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => { setShowAddForm(false); setNewStudent(initialStudentState); setEnrollmentsBuffer([]); }} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                                <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                            </div>
                        </form>
                    </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 border dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700">
                    <input
                        type="text"
                        placeholder={t('searchStudentPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="p-2 border dark:border-gray-500 rounded-md w-full bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                    />
                    <select
                        value={selectedDepartment}
                        onChange={(e) => setSelectedDepartment(e.target.value)}
                        className="p-2 border dark:border-gray-500 rounded-md bg-white dark:bg-gray-600 w-full text-gray-900 dark:text-white"
                    >
                        <option value="">{t('allDepartments')}</option>
                        {departments.map(dep => (
                            <option key={dep.id} value={dep.id}>{dep.name}</option>
                        ))}
                    </select>
                    <select
                        value={selectedEnrollmentType}
                        onChange={(e) => setSelectedEnrollmentType(e.target.value)}
                        className="p-2 border dark:border-gray-500 rounded-md bg-white dark:bg-gray-600 w-full text-gray-900 dark:text-white"
                    >
                        <option value="">{t('allEnrollmentTypes')}</option>
                        {Object.values(EnrollmentType).map(type => (
                            <option key={type} value={type}>{translateEnrollment(type)}</option>
                        ))}
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-start text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-start">{t('fullName')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('department')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('totalPrice')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('phone')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('grade')}</th>
                                <th scope="col" className="px-6 py-3 text-start">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map(student => (
                                <tr key={student.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer" onClick={() => setViewingStudent(student)}>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap flex items-center gap-3">
                                        {student.profilePicture ? (
                                            <img src={student.profilePicture} alt={student.fullName} className="w-8 h-8 rounded-full object-cover" />
                                        ) : (
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-300 text-xs font-bold">
                                                {student.fullName.charAt(0)}
                                            </div>
                                        )}
                                        {student.fullName}
                                    </td>
                                    <td className="px-6 py-4">
                                        {student.enrollments.map(e => departments.find(d => d.id === e.departmentId)?.name).join(', ')}
                                        {student.enrollments.length === 0 && <span className="text-gray-400">-</span>}
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">
                                        {calculateStudentTotalPrice(student.enrollments).toLocaleString()} {t('dinar')}
                                    </td>
                                    <td className="px-6 py-4">{student.phone}</td>
                                    <td className="px-6 py-4">{student.grade}</td>
                                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                        <div className="flex items-center gap-4">
                                            <button onClick={() => setEditingStudent(student)} className="font-medium text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                                                {t('edit')}
                                            </button>
                                            <button onClick={() => setStudentToDelete(student)} className="font-medium text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                                                {t('delete')}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const ReportsDashboard: React.FC<{ expenses: Expense[] }> = ({ expenses }) => {
    const { t, language } = useLanguage();
    const [year, setYear] = useState(new Date().getFullYear());
    const [month, setMonth] = useState<number | 'all'>('all');

    const years = Array.from(new Set(expenses.map(e => new Date(e.date).getFullYear()))).sort((a, b) => b - a);
    const months = [
        { val: 0, label: t('jan') }, { val: 1, label: t('feb') }, { val: 2, label: t('mar') },
        { val: 3, label: t('apr') }, { val: 4, label: t('may') }, { val: 5, label: t('jun') },
        { val: 6, label: t('jul') }, { val: 7, label: t('aug') }, { val: 8, label: t('sep') },
        { val: 9, label: t('oct') }, { val: 10, label: t('nov') }, { val: 11, label: t('dec') }
    ];

    const filteredExpenses = useMemo(() => {
        return expenses.filter(e => {
            const d = new Date(e.date);
            const yearMatch = d.getFullYear() === year;
            const monthMatch = month === 'all' ? true : d.getMonth() === month;
            return yearMatch && monthMatch;
        });
    }, [expenses, year, month]);

    const totalAmount = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);

    const categoryData: { name: string; value: number }[] = useMemo(() => {
        const data: Record<string, number> = {};
        filteredExpenses.forEach(e => {
            const cat = e.category || 'other';
            data[cat] = (data[cat] || 0) + e.amount;
        });
        return Object.entries(data)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [filteredExpenses]);

    const trendData: { label: string; value: number }[] = useMemo(() => {
        if (month === 'all') {
            const data: number[] = new Array(12).fill(0);
            expenses.filter(e => new Date(e.date).getFullYear() === year).forEach(e => {
                const m = new Date(e.date).getMonth();
                data[m] += e.amount;
            });
            return data.map((val, idx) => ({ label: months[idx].label, value: val }));
        } else {
            const data: number[] = [0, 0, 0, 0, 0];
            filteredExpenses.forEach(e => {
                const d = new Date(e.date).getDate();
                const week = Math.min(Math.floor((d - 1) / 7), 4);
                data[week] += e.amount;
            });
            return data.map((val, idx) => ({ label: `W${idx + 1}`, value: val }));
        }
    }, [expenses, filteredExpenses, year, month, months]);

    const COLORS = ['#6366f1', '#ef4444', '#22c55e', '#eab308', '#3b82f6', '#ec4899', '#64748b', '#8b5cf6'];

    const getPieSlices = () => {
        let cumulativePercent = 0;
        const total = categoryData.reduce((acc, cur) => acc + cur.value, 0);
        
        if (total === 0) return [];

        function getCoordinatesForPercent(percent: number) {
            const x = Math.cos(2 * Math.PI * percent);
            const y = Math.sin(2 * Math.PI * percent);
            return [x, y];
        }

        return categoryData.map((slice, index) => {
            const percent = slice.value / total;
            const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
            cumulativePercent += percent;
            const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
            const largeArcFlag = percent > 0.5 ? 1 : 0;
            const pathData = [
                `M 0 0`,
                `L ${startX} ${startY}`,
                `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
                `L 0 0`,
            ].join(' ');
            return { path: pathData, color: COLORS[index % COLORS.length], name: slice.name, value: slice.value, percent };
        });
    };

    const renderBarChart = () => {
        const maxVal = Math.max(...trendData.map(d => d.value), 1);
        const barWidth = 80 / (trendData.length || 1);
        
        return (
            <svg viewBox="0 0 100 60" className="w-full h-full">
                <line x1="0" y1="50" x2="100" y2="50" stroke="#e5e7eb" strokeWidth="0.5" />
                <line x1="0" y1="0" x2="100" y2="0" stroke="#e5e7eb" strokeWidth="0.5" />
                
                {trendData.map((item, index) => {
                    const height = (item.value / maxVal) * 50;
                    const x = 10 + index * (80 / (trendData.length || 1));
                    return (
                        <g key={index} className="group">
                            <rect 
                                x={x} 
                                y={50 - height} 
                                width={Math.max(0, barWidth - 2)} 
                                height={height} 
                                fill="#6366f1" 
                                className="hover:fill-indigo-400 transition-colors"
                            >
                                <title>{item.label}: {item.value.toLocaleString()}</title>
                            </rect>
                            <text x={x + (barWidth-2)/2} y="58" fontSize="3" textAnchor="middle" fill="#6b7280" className="dark:fill-gray-400">{item.label.substring(0,3)}</text>
                        </g>
                    );
                })}
            </svg>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                <select 
                    value={year} 
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                    {!years.includes(new Date().getFullYear()) && <option value={new Date().getFullYear()}>{new Date().getFullYear()}</option>}
                </select>
                <select 
                    value={month} 
                    onChange={(e) => setMonth(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                    className="p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                    <option value="all">{t('allYear')}</option>
                    {months.map(m => <option key={m.val} value={m.val}>{m.label}</option>)}
                </select>
                <div className="ml-auto flex items-center">
                     <span className="text-gray-500 dark:text-gray-400 mr-2">{t('totalExpenses')}:</span>
                     <span className="text-xl font-bold text-gray-900 dark:text-white">{totalAmount.toLocaleString()} {t('dinar')}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{t('spendingTrend')}</h3>
                    <div className="h-64 w-full">
                        {renderBarChart()}
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{t('spendingByCategory')}</h3>
                    <div className="flex flex-col sm:flex-row items-center justify-center h-full gap-8">
                        <div className="w-48 h-48 relative">
                            <svg viewBox="-1.1 -1.1 2.2 2.2" style={{ transform: 'rotate(-90deg)' }} className="w-full h-full">
                                {getPieSlices().map((slice, idx) => (
                                    <path 
                                        key={idx} 
                                        d={slice.path} 
                                        fill={slice.color} 
                                        stroke="white" 
                                        strokeWidth="0.02"
                                        className="dark:stroke-gray-800"
                                    >
                                        <title>{t(slice.name as any) || slice.name}: {slice.value.toLocaleString()} ({(slice.percent * 100).toFixed(1)}%)</title>
                                    </path>
                                ))}
                                {categoryData.length === 0 && (
                                    <circle cx="0" cy="0" r="1" fill="#e5e7eb" />
                                )}
                            </svg>
                        </div>
                        <div className="flex-1 w-full">
                            <ul className="space-y-2 text-sm">
                                {getPieSlices().map((slice, idx) => (
                                    <li key={idx} className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: slice.color }}></span>
                                            <span className="text-gray-700 dark:text-gray-300">{t(slice.name as any) || slice.name}</span>
                                        </div>
                                        <span className="font-semibold text-gray-900 dark:text-white">{slice.value.toLocaleString()}</span>
                                    </li>
                                ))}
                                {categoryData.length === 0 && <li className="text-gray-500 text-center italic">No data</li>}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


const ExpensesPage: React.FC<{ expenses: Expense[], setExpenses: React.Dispatch<React.SetStateAction<Expense[]>> }> = ({ expenses, setExpenses }) => {
    const { t, dir } = useLanguage();
    const [showAddForm, setShowAddForm] = useState(false);
    const [activeTab, setActiveTab] = useState<'list' | 'report'>('list');
    
    const [newExpense, setNewExpense] = useState({ 
        description: '', 
        amount: '', 
        date: new Date().toISOString().substring(0, 10), 
        spentBy: '',
        category: ''
    });
    const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);
    const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewExpense(prev => ({...prev, [name]: value}));
    };

    const handleAddExpense = (e: React.FormEvent) => {
        e.preventDefault();
        if (newExpense.description && newExpense.amount && newExpense.date && newExpense.spentBy && newExpense.category) {
            const expenseToAdd: Expense = {
                id: `e${Date.now()}`,
                description: newExpense.description,
                amount: parseFloat(newExpense.amount),
                date: newExpense.date,
                spentBy: newExpense.spentBy,
                category: newExpense.category
            };
            setExpenses(prev => [...prev, expenseToAdd].sort((a, b) => b.date.localeCompare(a.date)));
            setNewExpense({ description: '', amount: '', date: new Date().toISOString().substring(0, 10), spentBy: '', category: '' });
            setShowAddForm(false);
        } else {
            alert(t('fillAllFields'));
        }
    };
    
    const handleConfirmDelete = () => {
        if (!expenseToDelete) return;
        setExpenses(prev => prev.filter(exp => exp.id !== expenseToDelete.id));
        setExpenseToDelete(null);
    };
    
    const handleUpdateExpense = (updatedExpense: Expense) => {
        setExpenses(prev => prev.map(e => e.id === updatedExpense.id ? updatedExpense : e).sort((a, b) => b.date.localeCompare(a.date)));
        setEditingExpense(null);
    };

    const handleExport = () => {
        const headers = [
            { key: 'description', label: t('description') },
            { key: 'category', label: t('category') },
            { key: 'amount', label: t('amount') },
            { key: 'spentBy', label: t('spentByShort') },
            { key: 'date', label: t('date') },
        ];
        const dataToExport = expenses.map(e => ({
            ...e,
            category: t(e.category as any) || e.category
        }));
        exportToCSV(dataToExport, headers, 'expenses-list');
    };

    const ExpenseDeleteModal = () => {
        if (!expenseToDelete) return null;
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-start">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{t('deleteConfirmation')}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {t('deleteExpenseMsg')} "<strong>{expenseToDelete.description}</strong>"?
                    </p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setExpenseToDelete(null)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                            {t('cancel')}
                        </button>
                        <button onClick={handleConfirmDelete} className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600">
                            {t('yesDelete')}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const EditExpenseModal: React.FC<{ expense: Expense, onSave: (expense: Expense) => void, onCancel: () => void }> = ({ expense, onSave, onCancel }) => {
        const [formData, setFormData] = useState<Expense>(expense);

        const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setFormData(prev => ({ ...prev, [name]: name === 'amount' ? parseFloat(value) || 0 : value }));
        };

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            onSave(formData);
        };

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-2xl text-start">
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('editExpense')}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('description')}</label>
                                <input type="text" name="description" value={formData.description} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('category')}</label>
                                <select name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md shadow-sm" required>
                                    <option value="">{t('selectCategory')}</option>
                                    {EXPENSE_CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{t(cat as any)}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('amount')}</label>
                                <input type="number" name="amount" value={formData.amount} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('spentBy')}</label>
                                <input type="text" name="spentBy" value={formData.spentBy} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('date')}</label>
                                <input type="date" name="date" value={formData.date} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required />
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end gap-2">
                            <button type="button" onClick={onCancel} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                            <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    const handlePrint = () => {
        if (activeTab !== 'list') return;

        const printArea = document.getElementById('print-area');
        if (!printArea) return;

        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
        
        const doc = iframe.contentWindow?.document;
        if (!doc) {
            document.body.removeChild(iframe);
            return;
        }
        
        doc.open();
        doc.write(`
            <html>
                <head>
                    <title>${t('expensesReport')}</title>
                    <style>
                        body { direction: ${dir}; font-family: sans-serif; background-color: white; color: black; }
                        table { width: 100%; border-collapse: collapse; font-size: 12pt; }
                        h2 { text-align: center; margin-bottom: 20px; }
                        th, td { border: 1px solid #ccc; padding: 8px; text-align: ${dir === 'rtl' ? 'right' : 'left'}; }
                        th { background-color: #f2f2f2; }
                        .no-print { display: none !important; }
                        @page { size: A4; margin: 1.5cm; }
                    </style>
                </head>
                <body>
                    ${printArea.innerHTML}
                </body>
            </html>
        `);
        doc.close();

        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        
        setTimeout(() => {
            document.body.removeChild(iframe);
        }, 100);
    };
    
    return (
        <div>
            <ExpenseDeleteModal />
            {editingExpense && (
                <EditExpenseModal 
                    expense={editingExpense}
                    onSave={handleUpdateExpense}
                    onCancel={() => setEditingExpense(null)}
                />
            )}
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('expenses')}</h1>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                 <div className="flex space-x-1 rounded-xl bg-gray-100 dark:bg-gray-700 p-1 mb-6 w-fit">
                    <button
                        className={`w-32 rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-opacity-60 ring-offset-2 ring-offset-indigo-400 focus:outline-none focus:ring-2 ${activeTab === 'list' ? 'bg-white dark:bg-gray-600 shadow text-indigo-700 dark:text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-white/[0.12] hover:text-white'}`}
                        onClick={() => setActiveTab('list')}
                    >
                        {t('listView')}
                    </button>
                    <button
                        className={`w-32 rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-opacity-60 ring-offset-2 ring-offset-indigo-400 focus:outline-none focus:ring-2 ${activeTab === 'report' ? 'bg-white dark:bg-gray-600 shadow text-indigo-700 dark:text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-white/[0.12] hover:text-white'}`}
                        onClick={() => setActiveTab('report')}
                    >
                        {t('reportsView')}
                    </button>
                </div>

                {activeTab === 'list' ? (
                    <>
                         <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
                             {!showAddForm ? (
                                <button onClick={() => setShowAddForm(true)} className="bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600">{t('addExpense')}</button>
                             ) : (<div></div>)}
                             <div className="flex gap-2">
                                <button onClick={handlePrint} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">{t('printReport')}</button>
                                <button onClick={handleExport} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center gap-2">
                                    <ExportIcon />
                                    <span>{t('export')}</span>
                                </button>
                             </div>
                         </div>

                         {showAddForm && (
                             <div className="mb-6 p-4 border dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700">
                                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('addExpenseForm')}</h3>
                                <form onSubmit={handleAddExpense}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                                        <div className="lg:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('description')}</label>
                                            <input type="text" name="description" value={newExpense.description} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder={t('description')} required />
                                        </div>
                                        <div className="lg:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('category')}</label>
                                            <select name="category" value={newExpense.category} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 bg-white dark:bg-gray-600 text-gray-900 dark:text-white rounded-md shadow-sm" required>
                                                <option value="">{t('selectCategory')}</option>
                                                {EXPENSE_CATEGORIES.map(cat => (
                                                    <option key={cat} value={cat}>{t(cat as any)}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="lg:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('amount')}</label>
                                            <input type="number" name="amount" value={newExpense.amount} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder="750000" required />
                                        </div>
                                        <div className="lg:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('spentBy')}</label>
                                            <input type="text" name="spentBy" value={newExpense.spentBy} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white" placeholder={t('spentBy')} required />
                                        </div>
                                        <div className="lg:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('date')}</label>
                                            <input type="date" name="date" value={newExpense.date} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border dark:border-gray-500 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white" required />
                                        </div>
                                    </div>
                                     <div className="mt-4 flex justify-end gap-2">
                                        <button type="button" onClick={() => setShowAddForm(false)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">{t('cancel')}</button>
                                        <button type="submit" className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                                    </div>
                                </form>
                            </div>
                         )}
                         
                         <div id="print-area">
                            <h2 className="text-xl font-semibold mb-4 text-center text-gray-900 dark:text-white">{t('expensesReport')}</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-start text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-start">{t('description')}</th>
                                            <th scope="col" className="px-6 py-3 text-start">{t('category')}</th>
                                            <th scope="col" className="px-6 py-3 text-start">{t('amount')}</th>
                                            <th scope="col" className="px-6 py-3 text-start">{t('spentByShort')}</th>
                                            <th scope="col" className="px-6 py-3 text-start">{t('date')}</th>
                                            <th scope="col" className="px-6 py-3 no-print text-start">{t('actions')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {expenses.map(expense => (
                                            <tr key={expense.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{expense.description}</td>
                                                <td className="px-6 py-4">
                                                    <span className="bg-indigo-100 text-indigo-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-indigo-900 dark:text-indigo-300">
                                                        {t(expense.category as any) || expense.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">{expense.amount.toLocaleString()} {t('dinar')}</td>
                                                <td className="px-6 py-4">{expense.spentBy}</td>
                                                <td className="px-6 py-4">{expense.date}</td>
                                                <td className="px-6 py-4 no-print">
                                                    <div className="flex items-center gap-4">
                                                        <button
                                                            onClick={() => setEditingExpense(expense)}
                                                            className="font-medium text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                                                        >
                                                            {t('edit')}
                                                        </button>
                                                        <button
                                                            onClick={() => setExpenseToDelete(expense)}
                                                            className="font-medium text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                                                        >
                                                            {t('delete')}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                         </div>
                    </>
                ) : (
                    <ReportsDashboard expenses={expenses} />
                )}
            </div>
        </div>
    );
};

const AccountingPage: React.FC<{ students: Student[], expenses: Expense[], teachers: Teacher[] }> = ({ students, expenses, teachers }) => {
    const { t } = useLanguage();
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const totalIncome = useMemo(() => {
        return students.reduce<number>((total, student) => {
            const studentIncome = student.enrollments.reduce<number>((stTotal, enrollment) => {
                // Date filtering for enrollments
                if (startDate && enrollment.date < startDate) return stTotal;
                if (endDate && enrollment.date > endDate) return stTotal;

                let income: number = 0;
                if (enrollment.enrollmentType === EnrollmentType.Hourly) {
                    const teacher = teachers.find(t => t.departmentId === enrollment.departmentId);
                    const rate = teacher ? Number(teacher.hourlyRate) : 0;
                    const hours = enrollment.hours ? Number(enrollment.hours) : 0;
                    income = rate * hours;
                } else {
                    income = Number(enrollment.price);
                }
                return stTotal + income;
            }, 0);
            return total + studentIncome;
        }, 0);
    }, [students, teachers, startDate, endDate]);
    
    const totalExpenses = useMemo(() => {
        return expenses.reduce<number>((acc, expense) => {
            if (startDate && expense.date < startDate) return acc;
            if (endDate && expense.date > endDate) return acc;
            return acc + Number(expense.amount);
        }, 0);
    }, [expenses, startDate, endDate]);

    const netProfit = totalIncome - totalExpenses;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('accounting')}</h1>
             
             <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-6 flex flex-wrap items-end gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('startDate')}</label>
                    <input 
                        type="date" 
                        value={startDate} 
                        onChange={(e) => setStartDate(e.target.value)} 
                        className="block w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('endDate')}</label>
                    <input 
                        type="date" 
                        value={endDate} 
                        onChange={(e) => setEndDate(e.target.value)} 
                        className="block w-full p-2 text-sm border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600"
                    />
                </div>
                <div className="flex-grow"></div>
                {(startDate || endDate) && (
                    <button 
                        onClick={() => { setStartDate(''); setEndDate(''); }}
                        className="text-sm text-red-600 dark:text-red-400 hover:underline"
                    >
                        {t('clearFilter')}
                    </button>
                )}
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold text-green-600 dark:text-green-400">{t('totalIncome')}</h2>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalIncome.toLocaleString()} <span className="text-sm">{t('dinar')}</span></p>
                </div>
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">{t('totalExpenses')}</h2>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalExpenses.toLocaleString()} <span className="text-sm">{t('dinar')}</span></p>
                </div>
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold text-blue-600 dark:text-blue-400">{t('netProfit')}</h2>
                    <p className={`text-3xl font-bold ${netProfit >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{netProfit.toLocaleString()} <span className="text-sm">{t('dinar')}</span></p>
                </div>
            </div>
        </div>
    );
};

const SettingsPage: React.FC<{ 
    settings: { name: string; logoUrl: string; }, 
    setSettings: React.Dispatch<React.SetStateAction<{ name: string; logoUrl: string; }>>,
    theme: 'light' | 'dark',
    setTheme: (theme: 'light' | 'dark') => void,
    departments: Department[], setDepartments: React.Dispatch<React.SetStateAction<Department[]>>,
    teachers: Teacher[], setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>,
    students: Student[], setStudents: React.Dispatch<React.SetStateAction<Student[]>>,
    expenses: Expense[], setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>,
    users: User[], setUsers: React.Dispatch<React.SetStateAction<User[]>>
}> = ({ settings, setSettings, theme, setTheme, departments, setDepartments, teachers, setTeachers, students, setStudents, expenses, setExpenses, users, setUsers }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState(settings);

    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                if (loadEvent.target && typeof loadEvent.target.result === 'string') {
                    setFormData(prev => ({ ...prev, logoUrl: loadEvent.target.result as string }));
                }
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSettings(formData);
        alert(t('settingsSaved'));
    };

    const handleDownloadBackup = () => {
        const data = {
            version: "1.0",
            timestamp: new Date().toISOString(),
            settings: formData,
            departments,
            teachers,
            students,
            expenses,
            users
        };
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `backup_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        alert(t('backupCreated'));
    };

    const handleUploadBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (window.confirm(t('restoreWarning'))) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target?.result as string);
                    if (data.settings) setSettings(data.settings);
                    if (data.departments) setDepartments(data.departments);
                    if (data.teachers) setTeachers(data.teachers);
                    if (data.students) setStudents(data.students);
                    if (data.expenses) setExpenses(data.expenses);
                    if (data.users) setUsers(data.users);
                    alert(t('restoreSuccess'));
                } catch (error) {
                    console.error("Error parsing backup file:", error);
                    alert(t('invalidFile'));
                }
            };
            reader.readAsText(file);
        }
        // Reset input
        e.target.value = '';
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('settings')}</h1>
            
            {/* General Settings */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('systemName')} & {t('logo')}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('systemName')}</label>
                            <input 
                                type="text" 
                                name="name" 
                                value={formData.name} 
                                onChange={handleTextChange} 
                                className="mt-1 block w-full px-3 py-2 border dark:border-gray-600 border-gray-300 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white" 
                                placeholder={t('systemName')}
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('logo')}</label>
                            <input 
                                type="file" 
                                name="logoUrl"
                                accept="image/*" 
                                onChange={handleLogoChange} 
                                className="mt-1 block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 dark:file:bg-indigo-900 file:text-indigo-700 dark:file:text-indigo-300 hover:file:bg-indigo-100 dark:hover:file:bg-indigo-800"
                            />
                            {formData.logoUrl && <img src={formData.logoUrl} alt="Logo Preview" className="mt-4 h-20 w-20 object-contain border dark:border-gray-600 rounded-md" />}
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button type="submit" className="bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600">{t('save')}</button>
                    </div>
                </form>
            </div>

            {/* Backup & Restore Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{t('backup')}</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                        onClick={handleDownloadBackup}
                        className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                    >
                        <CloudDownloadIcon />
                        {t('downloadBackup')}
                    </button>
                    
                    <label className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg cursor-pointer transition-colors">
                        <CloudUploadIcon />
                        {t('restoreBackup')}
                        <input 
                            type="file" 
                            accept=".json" 
                            className="hidden" 
                            onChange={handleUploadBackup}
                        />
                    </label>
                </div>
            </div>
        </div>
    );
};

const ReportsPage: React.FC<{ students: Student[], teachers: Teacher[], expenses: Expense[], departments: Department[] }> = ({ students, teachers, expenses, departments }) => {
    const { t, translateEnrollment, dir } = useLanguage();
    const [reportType, setReportType] = useState<'teacher' | 'student' | 'expense'>('teacher');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [selectedTeacherId, setSelectedTeacherId] = useState('');

    // Calculate Report Data
    const reportData = useMemo(() => {
        if (reportType === 'teacher') {
            if (!selectedTeacherId) return [];
            const teacher = teachers.find(t => t.id === selectedTeacherId);
            if (!teacher) return [];
            
            // Find students enrolled in this teacher's department
            const data: any[] = [];
            students.forEach(student => {
                student.enrollments.forEach(enrollment => {
                    if (enrollment.departmentId === teacher.departmentId) {
                        // Check Date Range
                        if ((!startDate || enrollment.date >= startDate) && (!endDate || enrollment.date <= endDate)) {
                            let price = enrollment.price;
                            if (enrollment.enrollmentType === EnrollmentType.Hourly) {
                                price = (enrollment.hours || 0) * teacher.hourlyRate;
                            }
                            data.push({
                                studentName: student.fullName,
                                enrollmentType: enrollment.enrollmentType,
                                price: price,
                                date: enrollment.date
                            });
                        }
                    }
                });
            });
            return data;
        } else if (reportType === 'student') {
            const data: any[] = [];
            students.forEach(student => {
                student.enrollments.forEach(enrollment => {
                    if ((!startDate || enrollment.date >= startDate) && (!endDate || enrollment.date <= endDate)) {
                         // Calculate price
                         let price = enrollment.price;
                         if (enrollment.enrollmentType === EnrollmentType.Hourly) {
                            const teacher = teachers.find(t => t.departmentId === enrollment.departmentId);
                            price = (enrollment.hours || 0) * (teacher?.hourlyRate || 0);
                         }
                         const departmentName = departments.find(d => d.id === enrollment.departmentId)?.name || '';
                         
                         data.push({
                             studentName: student.fullName,
                             course: departmentName,
                             enrollmentType: enrollment.enrollmentType,
                             startDate: enrollment.date,
                             price: price
                         });
                    }
                });
            });
            return data;
        } else if (reportType === 'expense') {
            return expenses.filter(e => (!startDate || e.date >= startDate) && (!endDate || e.date <= endDate));
        }
        return [];
    }, [reportType, startDate, endDate, selectedTeacherId, students, teachers, expenses, departments]);

    const totalSum = useMemo(() => {
        return reportData.reduce((sum, item) => sum + (item.price || item.amount || 0), 0);
    }, [reportData]);

    const handlePrint = () => {
        const printArea = document.getElementById('report-print-area');
        if (!printArea) return;

        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
        
        const doc = iframe.contentWindow?.document;
        if (!doc) {
            document.body.removeChild(iframe);
            return;
        }
        
        doc.open();
        doc.write(`
            <html>
                <head>
                    <title>${t('reportResult')}</title>
                    <style>
                        body { direction: ${dir}; font-family: sans-serif; background-color: white; color: black; padding: 20px; }
                        table { width: 100%; border-collapse: collapse; font-size: 12pt; margin-top: 20px; }
                        h2, h3 { text-align: center; margin-bottom: 10px; }
                        th, td { border: 1px solid #ccc; padding: 8px; text-align: ${dir === 'rtl' ? 'right' : 'left'}; }
                        th { background-color: #f2f2f2; }
                        .total-row { font-weight: bold; background-color: #e5e7eb; }
                    </style>
                </head>
                <body>
                    <h2>${t('systemName')}</h2>
                    <h3>${reportType === 'teacher' ? t('teacherReport') : reportType === 'student' ? t('studentReport') : t('expenseReport')}</h3>
                    <p>${startDate ? startDate : '...'} - ${endDate ? endDate : '...'}</p>
                    ${printArea.innerHTML}
                </body>
            </html>
        `);
        doc.close();

        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        
        setTimeout(() => {
            document.body.removeChild(iframe);
        }, 100);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('reportsPage')}</h1>
            
            {/* Controls */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                <div className="flex flex-wrap gap-4 mb-4 border-b dark:border-gray-700 pb-4">
                    <button 
                        onClick={() => setReportType('teacher')}
                        className={`px-4 py-2 rounded-md transition-colors ${reportType === 'teacher' ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
                    >
                        {t('teacherReport')}
                    </button>
                    <button 
                         onClick={() => setReportType('student')}
                         className={`px-4 py-2 rounded-md transition-colors ${reportType === 'student' ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
                    >
                        {t('studentReport')}
                    </button>
                    <button 
                         onClick={() => setReportType('expense')}
                         className={`px-4 py-2 rounded-md transition-colors ${reportType === 'expense' ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
                    >
                        {t('expenseReport')}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('startDate')}</label>
                        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full p-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('endDate')}</label>
                        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full p-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>
                    
                    {reportType === 'teacher' && (
                        <div>
                             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('selectTeacher')}</label>
                             <select value={selectedTeacherId} onChange={(e) => setSelectedTeacherId(e.target.value)} className="w-full p-2 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                                <option value="">{t('selectTeacher')}</option>
                                {teachers.map(t => <option key={t.id} value={t.id}>{t.fullName}</option>)}
                             </select>
                        </div>
                    )}

                    <div>
                         <button onClick={handlePrint} className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2 w-full md:w-auto">
                            <div className="w-5 h-5"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg></div>
                            {t('print')}
                        </button>
                    </div>
                </div>
            </div>

            {/* Report Results */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                 <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{t('reportResult')}</h2>
                 <div id="report-print-area" className="overflow-x-auto">
                    <table className="w-full text-sm text-start text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-700">
                            <tr>
                                {reportType === 'teacher' && (
                                    <>
                                        <th className="px-6 py-3 text-start">{t('fullName')}</th>
                                        <th className="px-6 py-3 text-start">{t('enrollmentType')}</th>
                                        <th className="px-6 py-3 text-start">{t('date')}</th>
                                        <th className="px-6 py-3 text-start">{t('price')}</th>
                                    </>
                                )}
                                {reportType === 'student' && (
                                    <>
                                        <th className="px-6 py-3 text-start">{t('fullName')}</th>
                                        <th className="px-6 py-3 text-start">{t('department')}</th>
                                        <th className="px-6 py-3 text-start">{t('enrollmentType')}</th>
                                        <th className="px-6 py-3 text-start">{t('startDate')}</th>
                                        <th className="px-6 py-3 text-start">{t('price')}</th>
                                    </>
                                )}
                                {reportType === 'expense' && (
                                    <>
                                        <th className="px-6 py-3 text-start">{t('description')}</th>
                                        <th className="px-6 py-3 text-start">{t('category')}</th>
                                        <th className="px-6 py-3 text-start">{t('date')}</th>
                                        <th className="px-6 py-3 text-start">{t('amount')}</th>
                                    </>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                             {reportData.length > 0 ? reportData.map((item, index) => (
                                 <tr key={index} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                     {reportType === 'teacher' && (
                                         <>
                                            <td className="px-6 py-4">{item.studentName}</td>
                                            <td className="px-6 py-4">{translateEnrollment(item.enrollmentType)}</td>
                                            <td className="px-6 py-4">{item.date}</td>
                                            <td className="px-6 py-4">{item.price.toLocaleString()} {t('dinar')}</td>
                                         </>
                                     )}
                                     {reportType === 'student' && (
                                         <>
                                            <td className="px-6 py-4">{item.studentName}</td>
                                            <td className="px-6 py-4">{item.course}</td>
                                            <td className="px-6 py-4">{translateEnrollment(item.enrollmentType)}</td>
                                            <td className="px-6 py-4">{item.startDate}</td>
                                            <td className="px-6 py-4">{item.price.toLocaleString()} {t('dinar')}</td>
                                         </>
                                     )}
                                     {reportType === 'expense' && (
                                         <>
                                            <td className="px-6 py-4">{item.description}</td>
                                            <td className="px-6 py-4">{t(item.category) || item.category}</td>
                                            <td className="px-6 py-4">{item.date}</td>
                                            <td className="px-6 py-4">{item.amount.toLocaleString()} {t('dinar')}</td>
                                         </>
                                     )}
                                 </tr>
                             )) : (
                                 <tr>
                                     <td colSpan={5} className="px-6 py-4 text-center italic">No data found</td>
                                 </tr>
                             )}
                             {/* Total Row */}
                             <tr className="bg-gray-100 dark:bg-gray-700 font-bold text-gray-900 dark:text-white">
                                 <td colSpan={reportType === 'student' ? 4 : 3} className="px-6 py-4 text-end">{t('totalIncome')}:</td>
                                 <td className="px-6 py-4">{totalSum.toLocaleString()} {t('dinar')}</td>
                             </tr>
                        </tbody>
                    </table>
                 </div>
            </div>
        </div>
    );
};

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [currentPage, setCurrentPage] = useState<Page>('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    
    const [departments, setDepartments] = useState<Department[]>(initialDepartments);
    const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [expenses, setExpenses] = useState<Expense[]>(initialExpenses.sort((a, b) => b.date.localeCompare(a.date)));
    
    // User Management State
    const [users, setUsers] = useState<User[]>([defaultManager]);

    // Theme State
    const [theme, setTheme] = useState(() => {
        return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    });

    useEffect(() => {
        localStorage.setItem('theme', theme);
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    // Language State
    const [language, setLanguage] = useState(() => {
        const saved = localStorage.getItem('language');
        return ((saved === 'ku' || saved === 'en') ? saved : 'ku') as Language;
    });

    useEffect(() => {
        localStorage.setItem('language', language);
        const dir = language === 'ku' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = language;
    }, [language]);

    const t = (key: keyof typeof translations['ku']) => {
        return translations[language][key] || key;
    };

    const translateEnrollment = (type: string) => {
        if (language === 'ku') return type; 
        const map: Record<string, string> = {
             [EnrollmentType.VIP]: 'VIP',
             [EnrollmentType.Hourly]: 'Hourly',
             [EnrollmentType.FullSeason]: 'Full Season',
             [EnrollmentType.FullCurriculum]: 'Full Curriculum',
             [EnrollmentType.SummerCourse]: 'Summer Course',
        };
        return map[type] || type;
    };
    
    const [systemSettings, setSystemSettings] = useState(() => {
        try {
            const savedSettings = localStorage.getItem('systemSettings');
            const initial = { name: 'سیستەمی خول', logoUrl: '' };
            return savedSettings ? JSON.parse(savedSettings) : initial;
        } catch (error) {
            console.error("Could not parse settings from localStorage", error);
            return { name: 'سیستەمی خول', logoUrl: '' };
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('systemSettings', JSON.stringify(systemSettings));
        } catch (error) {
            console.error("Could not save settings to localStorage", error);
        }
    }, [systemSettings]);

    const handleLogin = (user: User) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
        // Reset to dashboard on login
        setCurrentPage('dashboard');
    };

    const performLogout = () => {
        setIsLoggedIn(false);
        setCurrentUser(null);
        setCurrentPage('dashboard');
        setShowLogoutConfirm(false);
    };

    const contextValue = {
        language,
        setLanguage,
        t,
        dir: language === 'ku' ? 'rtl' : 'ltr' as 'rtl' | 'ltr',
        translateEnrollment
    };

    const Content = () => {
         // Check permissions for current page
         const hasPermission = (page: Page) => {
             if (!currentUser) return false;
             if (currentUser.role === 'manager') return true;
             if (page === 'users') return false; // Only manager sees users
             // Allow access to reports for now, can be restricted later
             if (page === 'reports') return true;
             return currentUser.permissions[page as keyof UserPermissions];
         };

         const renderPage = () => {
            if (!hasPermission(currentPage)) {
                return <div className="p-10 text-center text-red-500">Access Denied</div>;
            }

            switch (currentPage) {
                case 'dashboard':
                    return <Dashboard students={students} teachers={teachers} />;
                case 'departments':
                    return <DepartmentsPage departments={departments} setDepartments={setDepartments} students={students} teachers={teachers} />;
                case 'teachers':
                    return <TeachersPage teachers={teachers} setTeachers={setTeachers} departments={departments} students={students} />;
                case 'students':
                    return <StudentsPage students={students} setStudents={setStudents} teachers={teachers} departments={departments} />;
                case 'expenses':
                    return <ExpensesPage expenses={expenses} setExpenses={setExpenses} />;
                case 'accounting':
                    return <AccountingPage students={students} expenses={expenses} teachers={teachers} />;
                case 'settings':
                    return (
                        <SettingsPage 
                            settings={systemSettings} 
                            setSettings={setSystemSettings} 
                            theme={theme} 
                            setTheme={setTheme}
                            departments={departments} setDepartments={setDepartments}
                            teachers={teachers} setTeachers={setTeachers}
                            students={students} setStudents={setStudents}
                            expenses={expenses} setExpenses={setExpenses}
                            users={users} setUsers={setUsers}
                        />
                    );
                case 'users':
                    return <UsersPage users={users} setUsers={setUsers} currentUser={currentUser!} />;
                case 'reports':
                    return <ReportsPage students={students} teachers={teachers} expenses={expenses} departments={departments} />;
                default:
                    return <Dashboard students={students} teachers={teachers} />;
            }
        };
        
        const navItems = [
            { name: t('dashboard'), page: 'dashboard', icon: <DashboardIcon />, visible: hasPermission('dashboard') },
            { name: t('departments'), page: 'departments', icon: <DepartmentIcon />, visible: hasPermission('departments') },
            { name: t('teachers'), page: 'teachers', icon: <TeacherIcon />, visible: hasPermission('teachers') },
            { name: t('students'), page: 'students', icon: <StudentIcon />, visible: hasPermission('students') },
            { name: t('expenses'), page: 'expenses', icon: <ExpenseIcon />, visible: hasPermission('expenses') },
            { name: t('accounting'), page: 'accounting', icon: <AccountingIcon />, visible: hasPermission('accounting') },
            { name: t('reportsPage'), page: 'reports', icon: <DocumentReportIcon />, visible: hasPermission('reports') },
            { name: t('settings'), page: 'settings', icon: <SettingsIcon />, visible: hasPermission('settings') },
            { name: t('users'), page: 'users', icon: <UsersIcon />, visible: currentUser?.role === 'manager' },
        ];
        
        const Sidebar = () => (
            <div className="w-64 bg-white dark:bg-gray-800 flex flex-col h-full border-r border-gray-200 dark:border-gray-700 transition-colors duration-200">
                <div className="flex items-center justify-center h-20 border-b border-gray-200 dark:border-gray-700 p-2">
                    {systemSettings.logoUrl ? 
                        <img src={systemSettings.logoUrl} alt="Logo" className="w-12 h-12 object-contain rounded-full"/> : 
                        <LogoIcon />
                    }
                    <h1 className="text-lg font-bold mr-2 truncate text-gray-800 dark:text-white">{systemSettings.name}</h1>
                </div>
                 <div className="flex items-center justify-center p-4 border-b border-gray-200 dark:border-gray-700 flex-col">
                    <div className="text-sm font-semibold mb-2 text-gray-800 dark:text-white">{currentUser?.fullName}</div>
                    <div className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-gray-600 dark:text-gray-300 capitalize border border-gray-200 dark:border-gray-600">{t(currentUser?.role || 'admin')}</div>
                </div>
                <div className="flex justify-center p-2 border-b border-gray-200 dark:border-gray-700">
                     <button 
                        onClick={() => setLanguage(language === 'ku' ? 'en' : 'ku')}
                        className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white text-sm py-1 px-3 rounded border border-gray-300 dark:border-gray-500 transition-colors"
                    >
                        {language === 'ku' ? 'English' : 'کوردی'}
                    </button>
                </div>
                <nav className="flex-grow overflow-y-auto">
                    <ul className="mt-2">
                        {navItems.filter(i => i.visible).map(item => (
                            <li key={item.page}>
                                <a href="#" onClick={(e) => {
                                        e.preventDefault(); 
                                        setCurrentPage(item.page as Page);
                                        setIsSidebarOpen(false);
                                    }} className={`flex items-center py-3 px-6 transition-colors ${
                                        currentPage === item.page 
                                            ? 'bg-indigo-50 dark:bg-gray-900 text-indigo-600 dark:text-white border-r-4 border-indigo-500' 
                                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                    }`}>
                                    <div className={currentPage === item.page ? 'text-indigo-600 dark:text-white' : 'text-gray-500 dark:text-gray-400'}>
                                         {item.icon}
                                    </div>
                                    <span className="mx-4 font-medium">{item.name}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <button onClick={() => setShowLogoutConfirm(true)} className="w-full flex items-center justify-center py-2 px-4 bg-red-500 hover:bg-red-600 text-white rounded shadow-md transition-colors">
                        <LogoutIcon />
                        <span className="mr-2">{t('logout')}</span>
                    </button>
                </div>
            </div>
        );

        const LogoutConfirmationModal = () => {
            if (!showLogoutConfirm) return null;
            return (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md text-start">
                        <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{t('logoutConfirmation')}</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            {t('logoutMessage')}
                        </p>
                        <div className="flex justify-end gap-4">
                            <button onClick={() => setShowLogoutConfirm(false)} className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white px-6 py-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500">
                                {t('cancel')}
                            </button>
                            <button onClick={performLogout} className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600">
                                {t('yesLogout')}
                            </button>
                        </div>
                    </div>
                </div>
            );
        };

        if (!isLoggedIn) {
            return <LoginPage onLogin={handleLogin} logoUrl={systemSettings.logoUrl} users={users} />;
        }

        return (
             <div className="flex h-screen bg-gray-100 dark:bg-gray-900 font-sans" style={{fontFamily: language === 'ku' ? "'KurdishFont', sans-serif" : 'sans-serif'}}>
                <LogoutConfirmationModal />
                
                <div className="hidden md:flex flex-shrink-0">
                     <Sidebar />
                </div>
        
                <div className={`fixed inset-0 z-30 transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'} md:hidden`}>
                    <div className="absolute inset-0 bg-black/50" onClick={() => setIsSidebarOpen(false)}></div>
                    <div className={`absolute top-0 ${language === 'ku' ? 'right-0' : 'left-0'} h-full transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : (language === 'ku' ? 'translate-x-full' : '-translate-x-full')}`}>
                        <Sidebar />
                    </div>
                </div>
        
                <div className="flex-1 flex flex-col overflow-hidden">
                    <header className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center gap-3">
                            <button className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white" onClick={() => setIsSidebarOpen(true)}>
                                <HamburgerIcon />
                            </button>
                            <h1 className="text-xl font-semibold text-gray-800 dark:text-white">{t('welcome')}, {currentUser?.fullName}</h1>
                        </div>
                        
                        <button 
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            title={theme === 'dark' ? t('light') : t('dark')}
                        >
                            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                        </button>
                    </header>
                    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-6">
                        {renderPage()}
                    </main>
                </div>
            </div>
        );
    }

    return (
        <LanguageContext.Provider value={contextValue}>
            <Content />
        </LanguageContext.Provider>
    );
}