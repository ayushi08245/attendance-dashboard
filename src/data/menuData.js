import {
  FaUserShield,
  FaHome,
  FaRegEdit,
  FaUserClock,
  FaFileInvoiceDollar,
  FaTrophy,
  FaUserPlus,
  FaChalkboardTeacher,
  FaEllipsisH,
} from 'react-icons/fa';

/**
 * Sidebar navigation configuration.
 * `key` is used for active-state tracking, `children` (if present)
 * renders a nested/expandable list under the parent item.
 */
export const menuItems = [
  // { key: 'admin', label: 'Admin', icon: FaUserShield },
  {
    key: 'admin',
    label: 'Admin',
    icon: FaUserShield,
    children: [
      { key: 'user', label: 'User' },
      // { key: 'ramesh', label: 'Ramesh' },
      { key: 'more feature', label: 'More Features' },
    ],
  },
  { key: 'self-service', label: 'Self Service', icon: FaHome 
    ,
    children: [
      { key: 'profile', label: 'Profile' },
      { key: 'settings', label: 'Settings' },
    ],
  },
  { key: 'leave', label: 'Leave', icon: FaRegEdit },
  {
    key: 'time',
    label: 'Time',
    icon: FaUserClock,
    children: [
      { key: 'my-attendance', label: 'My Attendance' },
      { key: 'team-attendance', label: 'Team Attendance' },
      { key: 'attendance-regularize', label: 'Regularization' },
    ],
  },
  { key: 'claims', label: 'Claims', icon: FaFileInvoiceDollar },
  { key: 'pms', label: 'PMS', icon: FaTrophy },
  { key: 'recruitment', label: 'Recruitment', icon: FaUserPlus },
  { key: 'training', label: 'Training', icon: FaChalkboardTeacher },
  { key: 'more', label: 'More...', icon: FaEllipsisH },
];
