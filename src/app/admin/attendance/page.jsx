// 'use client';

// import { useState, useEffect } from 'react';
// import API_BASE_URL from '@/lib/api';

// const formatTime = (timeValue) => {
//   if (!timeValue || timeValue === '-') return '-';
//   const date = new Date(timeValue);
//   if (!isNaN(date.getTime())) {
//     return date.toLocaleTimeString('en-US', {
//       timeZone: 'Asia/Dhaka',
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true,
//     });
//   }
//   return timeValue;
// };

// export default function AttendancePage() {
//   const [logs, setLogs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedDate, setSelectedDate] = useState('');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('All');

//   useEffect(() => {
//     const fetchAttendanceLogs = async () => {
//       try {
//         setLoading(true);

//         let queryParams = [];
//         if (selectedDate) queryParams.push(`date=${selectedDate}`);
//         if (statusFilter !== 'All') queryParams.push(`status=${statusFilter}`);

//         const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
//         const res = await fetch(`${API_BASE_URL}/attendance/logs${queryString}`);

//         if (!res.ok) {
//           setLogs([]);
//           return;
//         }

//         const data = await res.json();
//         setLogs(Array.isArray(data) ? data : []);
//       } catch (error) {
//         console.error('Error fetching attendance logs:', error);
//         setLogs([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAttendanceLogs();
//   }, [selectedDate, statusFilter]);

//   // Client-side search filtering
//   const filteredLogs = logs.filter(log =>
//     log.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     log.employeeId?.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   // CSV Export Function
//   const exportToCSV = () => {
//     if (filteredLogs.length === 0) {
//       alert('No logs available to export!');
//       return;
//     }

//     const headers = ['Date', 'Employee ID', 'Name', 'Department', 'Designation', 'Check In', 'Check Out', 'Status'];
//     const rows = filteredLogs.map(log => [
//       log.date || '',
//       log.employeeId || '',
//       `"${log.name || ''}"`,
//       `"${log.department || '-'}"`,
//       `"${log.designation || '-'}"`,
//       `"${formatTime(log.checkIn)}"`,
//       `"${formatTime(log.checkOut)}"`,
//       log.status || ''
//     ]);

//     const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' 
//       + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

//     const encodedUri = encodeURI(csvContent);
//     const link = document.createElement('a');
//     link.setAttribute('href', encodedUri);
//     link.setAttribute('download', `Attendance_Logs_${selectedDate || 'All'}.csv`);
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="p-6 space-y-6 bg-[#09090b] text-zinc-100 min-h-screen">
//       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">Attendance Logs</h1>
//           <p className="text-xs text-zinc-400">View and filter detailed check-in records</p>
//         </div>

//         {/* Search, Filters and Export Button */}
//         <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
//           <input
//             type="text"
//             placeholder="Search by Name / ID..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="bg-[#121215] border border-[#27272a] text-xs text-white px-3 py-2 rounded-xl focus:outline-none w-full sm:w-44"
//           />

//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="bg-[#121215] border border-[#27272a] text-xs text-white px-3 py-2 rounded-xl focus:outline-none"
//           >
//             <option value="All">All Status</option>
//             <option value="On Time">On Time</option>
//             <option value="Late">Late</option>
//           </select>

//           <input
//             type="date"
//             value={selectedDate}
//             onChange={(e) => setSelectedDate(e.target.value)}
//             className="bg-[#121215] border border-[#27272a] text-xs text-white px-3 py-2 rounded-xl focus:outline-none"
//           />

//           {selectedDate && (
//             <button
//               onClick={() => setSelectedDate('')}
//               className="text-xs text-zinc-400 hover:text-white px-2.5 py-2 border border-[#27272a] bg-[#121215] rounded-xl transition-all"
//             >
//               Clear
//             </button>
//           )}

//           <button
//             onClick={exportToCSV}
//             className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-2 rounded-xl transition-all shadow-md flex items-center gap-1.5"
//           >
//             📥 Export CSV
//           </button>
//         </div>
//       </div>

//       <div className="bg-[#121215] border border-[#1e1e22] rounded-xl overflow-hidden shadow-xl">
//         <table className="w-full text-left text-xs">
//           <thead className="bg-[#1a1a1e] text-zinc-400 border-b border-[#27272a]">
//             <tr>
//               <th className="p-3.5 font-semibold">Date</th>
//               <th className="p-3.5 font-semibold">Employee ID</th>
//               <th className="p-3.5 font-semibold">Name</th>
//               <th className="p-3.5 font-semibold">Department</th>
//               <th className="p-3.5 font-semibold">Designation</th>
//               <th className="p-3.5 font-semibold">Check In</th>
//               <th className="p-3.5 font-semibold">Check Out</th>
//               <th className="p-3.5 font-semibold">Status</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-[#1e1e22] text-zinc-300">
//             {loading ? (
//               <tr>
//                 <td colSpan={8} className="p-6 text-center text-zinc-500">Loading logs...</td>
//               </tr>
//             ) : filteredLogs.length > 0 ? (
//               filteredLogs.map((log) => (
//                 <tr key={log._id || log.id} className="hover:bg-[#1a1a1e]/50 transition-colors">
//                   <td className="p-3.5 text-zinc-400 font-mono">{log.date}</td>
//                   <td className="p-3.5 font-mono text-zinc-400">{log.employeeId}</td>
//                   <td className="p-3.5 font-medium text-white">{log.name}</td>
//                   <td className="p-3.5 text-zinc-300">{log.department || '-'}</td>
//                   <td className="p-3.5 text-zinc-300">{log.designation || '-'}</td>
//                   <td className="p-3.5 text-emerald-400 font-mono">{formatTime(log.checkIn)}</td>
//                   <td className="p-3.5 text-amber-400 font-mono">{formatTime(log.checkOut)}</td>
//                   <td className="p-3.5">
//                     <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
//                       log.status === 'On Time' 
//                         ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
//                         : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
//                     }`}>
//                       {log.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={8} className="p-6 text-center text-zinc-500">No attendance records found.</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }



'use client';

import { useState, useEffect } from 'react';
import API_BASE_URL from '@/lib/api';
import LeaveModal from '@/components/admin/LeaveModal';
import FieldWorkModal, { formatFieldWorkTime } from '@/components/admin/FieldWorkModal';
import FieldWorkDetails, { isFieldWorkRecord } from '@/components/admin/FieldWorkDetails';
import StatusBadge, { getDisplayStatus } from '@/components/admin/StatusBadge';

const getStatusLabel = (log) => {
  const status = getDisplayStatus(log);
  return status === 'On Leave' && log.leaveType ? `${status} (${log.leaveType})` : status;
};

const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

const downloadCsv = (headers, rows, filename) => {
  const content = `\uFEFF${[headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\n')}`;
  const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const formatTime = (timeValue) => {
  if (!timeValue || timeValue === '-') return '-';
  const date = new Date(timeValue);
  if (!isNaN(date.getTime())) {
    return date.toLocaleTimeString('en-US', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }
  return timeValue;
};

export default function AttendancePage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [isFieldWorkModalOpen, setIsFieldWorkModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth);
  const [monthlyReportLoading, setMonthlyReportLoading] = useState('');
  const [monthlyReportMessage, setMonthlyReportMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchAttendanceLogs = async () => {
      try {
        setLoading(true);

        let queryParams = [];
        if (selectedDate) queryParams.push(`date=${selectedDate}`);
        if (statusFilter !== 'All') queryParams.push(`status=${encodeURIComponent(statusFilter)}`);

        const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
        const res = await fetch(`${API_BASE_URL}/attendance/logs${queryString}`);

        if (!res.ok) {
          setLogs([]);
          return;
        }

        const data = await res.json();
        setLogs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching attendance logs:', error);
        setLogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendanceLogs();
  }, [selectedDate, statusFilter, refreshKey]);

  // Client-side search filtering
  const filteredLogs = logs.filter(log =>
    log.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.employeeId?.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  const downloadMonthlyReport = async (reportType) => {
    if (!selectedMonth) return;

    setMonthlyReportLoading(reportType);
    setMonthlyReportMessage({ type: '', text: '' });

    try {
      const [logsResponse, employeesResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/attendance/logs`),
        fetch(`${API_BASE_URL}/employees`),
      ]);
      if (!logsResponse.ok) {
        throw new Error(`Failed to load attendance records (HTTP ${logsResponse.status}).`);
      }
      if (!employeesResponse.ok) {
        throw new Error(`Failed to load employees (HTTP ${employeesResponse.status}).`);
      }

      const allLogs = await logsResponse.json();
      if (!Array.isArray(allLogs)) {
        throw new Error('The attendance records response is invalid.');
      }

      const employeeData = await employeesResponse.json();
      const employees = Array.isArray(employeeData) ? employeeData : employeeData.employees;
      if (!Array.isArray(employees)) {
        throw new Error('The employees response is invalid.');
      }

      const monthPrefix = `${selectedMonth}-`;
      const monthLogs = allLogs.filter((log) => String(log.date || '').startsWith(monthPrefix));
      if (reportType === 'late' || reportType === 'leave') {
        const isLateReport = reportType === 'late';
        const eventLogs = monthLogs.filter((log) =>
          isLateReport ? getDisplayStatus(log) === 'Late' : getDisplayStatus(log) === 'On Leave'
        );
        const employeesById = new Map(
          employees.filter((employee) => employee.employeeId).map((employee) => [employee.employeeId, employee])
        );

        eventLogs.forEach((log) => {
          if (log.employeeId && !employeesById.has(log.employeeId)) {
            employeesById.set(log.employeeId, log);
          }
        });

        const logsByEmployee = new Map();
        eventLogs.forEach((log) => {
          if (!log.employeeId) return;
          const employeeLogs = logsByEmployee.get(log.employeeId) || [];
          employeeLogs.push(log);
          logsByEmployee.set(log.employeeId, employeeLogs);
        });

        const employeeRows = [...employeesById.values()]
          .sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')))
          .map((employee) => {
            const employeeLogs = (logsByEmployee.get(employee.employeeId) || [])
              .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
            const details = isLateReport
              ? employeeLogs.map((log) => `${log.date} ${formatTime(log.checkIn)}`).join('; ')
              : employeeLogs.map((log) => `${log.date} (${log.leaveType || 'Leave'})`).join('; ');

            return [
              employee.employeeId,
              employee.name,
              employee.department || '-',
              employee.designation || '-',
              employeeLogs.length,
              details,
            ];
          });

        if (employeeRows.length === 0) {
          setMonthlyReportMessage({
            type: 'error',
            text: `No employees found for the ${selectedMonth} report; no file was downloaded.`,
          });
          return;
        }

        const headers = isLateReport
          ? ['Employee ID', 'Name', 'Department', 'Designation', 'Late Count', 'Late Dates and Check-in Times']
          : ['Employee ID', 'Name', 'Department', 'Designation', 'Leave Count', 'Leave Dates and Types'];
        downloadCsv(headers, employeeRows, `Monthly_${reportType}_Report_${selectedMonth}.csv`);
        setMonthlyReportMessage({
          type: 'success',
          text: `${employeeRows.length} employees included; ${eventLogs.length} ${reportType} records.`,
        });
        return;
      }

      const settingsResponse = await fetch(`${API_BASE_URL}/settings`);
      if (!settingsResponse.ok) {
        throw new Error(`Failed to load attendance settings (HTTP ${settingsResponse.status}).`);
      }

      const settings = await settingsResponse.json();
      const weeklyOff = Array.isArray(settings.weeklyOff) ? settings.weeklyOff : ['Friday', 'Saturday'];
      const attendanceByDay = new Set(
        monthLogs
          .filter((log) => log.employeeId && log.date)
          .map((log) => `${log.employeeId}|${log.date}`)
      );
      const [year, month] = selectedMonth.split('-').map(Number);
      const daysInMonth = new Date(year, month, 0).getDate();
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

      const reportLogs = monthLogs.filter((log) => getDisplayStatus(log) === 'Absent');
      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = `${selectedMonth}-${String(day).padStart(2, '0')}`;
        if (date >= today) continue;

        const weekday = new Date(year, month - 1, day, 12).toLocaleDateString('en-US', { weekday: 'long' });
        if (weeklyOff.includes(weekday)) continue;

        employees.forEach((employee) => {
          if (!employee.employeeId || attendanceByDay.has(`${employee.employeeId}|${date}`)) return;
          reportLogs.push({
            date,
            employeeId: employee.employeeId,
            name: employee.name,
            department: employee.department,
            designation: employee.designation,
            status: 'Absent',
          });
        });
      }

      if (reportLogs.length === 0) {
        setMonthlyReportMessage({
          type: 'error',
          text: `No ${reportType} records found for ${selectedMonth}; no file was downloaded.`,
        });
        return;
      }

      reportLogs.sort((a, b) =>
        String(b.date || '').localeCompare(String(a.date || '')) ||
        String(a.name || '').localeCompare(String(b.name || ''))
      );
      const headers = ['Date', 'Employee ID', 'Name', 'Department', 'Designation', 'Check In', 'Check Out', 'Leave Type', 'Status'];
      const rows = reportLogs.map((log) => [
        log.date,
        log.employeeId,
        log.name,
        log.department || '-',
        log.designation || '-',
        formatTime(log.checkIn),
        formatTime(log.checkOut),
        log.leaveType || '',
        getDisplayStatus(log),
      ]);

      downloadCsv(headers, rows, `Monthly_${reportType}_Report_${selectedMonth}.csv`);
      setMonthlyReportMessage({ type: 'success', text: `${reportLogs.length} records downloaded.` });
    } catch (error) {
      console.error(`Error downloading monthly ${reportType} report:`, error);
      setMonthlyReportMessage({
        type: 'error',
        text: error.message || 'Could not download the report. Please try again.',
      });
    } finally {
      setMonthlyReportLoading('');
    }
  };

  // CSV Export Function
  const exportToCSV = () => {
    if (filteredLogs.length === 0) {
      alert('No logs available to export!');
      return;
    }

    const headers = ['Date', 'Employee ID', 'Name', 'Department', 'Designation', 'Check In', 'Check Out', 'Field Work Reason', 'Field Work Time', 'Status'];
    const rows = filteredLogs.map(log => {
      const isFieldWork = isFieldWorkRecord(log);
      return [
        log.date || '',
        log.employeeId || '',
        csvCell(log.name),
        csvCell(log.department || '-'),
        csvCell(log.designation || '-'),
        csvCell(formatTime(log.checkIn)),
        csvCell(formatTime(log.checkOut)),
        csvCell(isFieldWork ? log.fieldWorkReason || '-' : '-'),
        csvCell(isFieldWork ? formatFieldWorkTime(log) || '-' : '-'),
        csvCell(getStatusLabel(log))
      ];
    });

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Attendance_Logs_${selectedDate || 'All'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 space-y-6 bg-[#09090b] text-zinc-100 min-h-screen">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Attendance Logs</h1>
          <p className="text-xs text-zinc-400">View and filter detailed check-in records</p>
        </div>

        {/* Search, Filters and Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <input
            type="text"
            placeholder="Search by Name / ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-[#121215] border border-[#27272a] text-xs text-white px-3 py-2 rounded-xl focus:outline-none w-full sm:w-44"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#121215] border border-[#27272a] text-xs text-white px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="All">All Status</option>
            <option value="On Time">On Time</option>
            <option value="Late">Late</option>
            <option value="On Leave">On Leave</option>
            <option value="Field Work">Field Work</option>
          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-[#121215] border border-[#27272a] text-xs text-white px-3 py-2 rounded-xl focus:outline-none"
          />

          {selectedDate && (
            <button
              onClick={() => setSelectedDate('')}
              className="text-xs text-zinc-400 hover:text-white px-2.5 py-2 border border-[#27272a] bg-[#121215] rounded-xl transition-all"
            >
              Clear
            </button>
          )}

          <button
            onClick={() => setIsLeaveModalOpen(true)}
            className="text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 rounded-xl transition-all shadow-md flex items-center gap-1.5"
          >
            + Assign Leave
          </button>

          <button
            onClick={() => setIsFieldWorkModalOpen(true)}
            className="text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-2 rounded-xl transition-all shadow-md flex items-center gap-1.5"
          >
            🚗 + Assign Field Work
          </button>

          <button
            onClick={exportToCSV}
            className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-2 rounded-xl transition-all shadow-md flex items-center gap-1.5"
          >
            📥 Export CSV
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#27272a] bg-[#121215] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white">Monthly Reports</h2>
            <p className="mt-1 text-[11px] text-zinc-400">
              Late and leave reports list each employee with totals and dates. Absences are inferred through yesterday; public holidays are not excluded.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="month"
              aria-label="Select report month"
              value={selectedMonth}
              onChange={(event) => setSelectedMonth(event.target.value)}
              className="bg-[#1a1a1e] border border-[#27272a] text-xs text-white px-3 py-2 rounded-xl focus:outline-none"
            />
            {[
              { type: 'late', label: 'Download Employee-wise Late Report' },
              { type: 'absent', label: 'Download Absent Report' },
              { type: 'leave', label: 'Download Employee-wise Leave Report' },
            ].map(({ type, label }) => (
              <button
                key={type}
                type="button"
                onClick={() => downloadMonthlyReport(type)}
                disabled={Boolean(monthlyReportLoading) || !selectedMonth}
                className="text-xs font-semibold bg-[#1a1a1e] hover:bg-[#27272a] border border-[#27272a] text-zinc-200 px-3 py-2 rounded-xl transition-all disabled:opacity-50"
              >
                {monthlyReportLoading === type ? 'Preparing...' : label}
              </button>
            ))}
          </div>
        </div>
        {monthlyReportMessage.text && (
          <p
            role="status"
            className={`text-xs ${
              monthlyReportMessage.type === 'success' ? 'text-emerald-400' : 'text-red-400'
            }`}
          >
            {monthlyReportMessage.text}
          </p>
        )}
      </div>

      <div className="bg-[#121215] border border-[#1e1e22] rounded-xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#1a1a1e] text-zinc-400 border-b border-[#27272a]">
            <tr>
              <th className="p-3.5 font-semibold">Date</th>
              <th className="p-3.5 font-semibold">Employee ID</th>
              <th className="p-3.5 font-semibold">Name</th>
              <th className="p-3.5 font-semibold">Department</th>
              <th className="p-3.5 font-semibold">Designation</th>
              <th className="p-3.5 font-semibold">Check In</th>
              <th className="p-3.5 font-semibold">Check Out</th>
              <th className="p-3.5 font-semibold">Field Work</th>
              <th className="p-3.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e1e22] text-zinc-300">
            {loading ? (
              <tr>
                <td colSpan={9} className="p-6 text-center text-zinc-500">Loading logs...</td>
              </tr>
            ) : filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <tr key={log._id || log.id} className="hover:bg-[#1a1a1e]/50 transition-colors">
                  <td className="p-3.5 text-zinc-400 font-mono">{log.date}</td>
                  <td className="p-3.5 font-mono text-zinc-400">{log.employeeId}</td>
                  <td className="p-3.5 font-medium text-white">{log.name}</td>
                  <td className="p-3.5 text-zinc-300">{log.department || '-'}</td>
                  <td className="p-3.5 text-zinc-300">{log.designation || '-'}</td>
                  <td className="p-3.5 text-emerald-400 font-mono">{formatTime(log.checkIn)}</td>
                  <td className="p-3.5 text-amber-400 font-mono">{formatTime(log.checkOut)}</td>
                  <td className="p-3.5">
                    <FieldWorkDetails record={log} />
                  </td>
                  <td className="p-3.5">
                    <StatusBadge record={log} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="p-6 text-center text-zinc-500">No attendance records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Assign Leave Modal */}
      <LeaveModal
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
        onSuccess={() => setRefreshKey((prev) => prev + 1)}
      />

      {/* Assign Field Work Modal */}
      <FieldWorkModal
        isOpen={isFieldWorkModalOpen}
        onClose={() => setIsFieldWorkModalOpen(false)}
        onSuccess={() => setRefreshKey((prev) => prev + 1)}
      />
    </div>
  );
}
