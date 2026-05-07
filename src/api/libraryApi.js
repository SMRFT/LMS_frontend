import api from './axios';

// Stats & Dashboard
export const getStats = () => api.get('circulation/stats/').then(res => ({
    totalBooks: res.data.total_books,
    totalNonBooks: res.data.total_non_books,
    booksIn: res.data.books_in,
    booksOut: res.data.books_out,
    activeMembers: 0, // Placeholder
    issuedBooks: res.data.total_out,
    overdueBooks: 0
})).catch(err => ({
    totalBooks: 0,
    totalNonBooks: 0,
    booksIn: 0,
    booksOut: 0,
    activeMembers: 0,
    issuedBooks: 0,
    overdueBooks: 0
}));

// Items (Books, Non-Books, etc.)
export const getBooks = (params) => api.get('books/', { params });
export const createBook = (data) => api.post('books/', data);
export const updateBook = (id, data) => api.put(`books/${id}/`, data);

export const getNonBooks = (params) => api.get('nonbooks/', { params });
export const createNonBook = (data) => api.post('nonbooks/', data);

export const getPeriodicals = (params) => api.get('periodicals/', { params });
export const createPeriodical = (data) => api.post('periodicals/', data);

export const getBackVolumes = (params) => api.get('backvolumes/', { params });
export const createBackVolume = (data) => api.post('backvolumes/', data);

// Users / Staff
export const getStaff = (params) => api.get('staff/', { params });
export const createStaff = (data) => api.post('staff/', data);
export const registerStaff = (data) => api.post('register/', data);

// Members
export const getMembers = (params) => api.get('members/', { params });
export const createMember = (data) => api.post('members/', data);

// Circulation
export const getCirculation = (params) => api.get('circulation/', { params });
export const issueItem = (data) => api.post('circulation/issue_item/', data);
export const returnItem = (data) => api.post('circulation/return_item/', data);
export const getCirculationDetails = (params) => api.get('circulation/get_details/', { params });
export const getCirculationStats = () => api.get('circulation/stats/');

// Gate Log
export const getGateLog = () => api.get('gate/');
export const logGateEntry = (reg_no) => api.post('gate/log_entry/', { reg_no });

// Metadata
export const getDepartments = () => api.get('departments/');
export const createDepartment = (data) => api.post('departments/', data);
export const getSubjects = () => api.get('subjects/');
export const createSubject = (data) => api.post('subjects/', data);
export const getMemberTypes = () => api.get('membertypes/');
export const createMemberType = (data) => api.post('membertypes/', data);
