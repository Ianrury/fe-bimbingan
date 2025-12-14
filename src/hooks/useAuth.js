import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '../store/slices/userSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { data, role, loading, error, isAuthenticated } = useSelector((state) => state.user);

  useEffect(() => {
    // Auto fetch user saat component mount
    const token = localStorage.getItem('token');
    if (token && !data) {
      dispatch(fetchUser());
    }
  }, [dispatch, data]);

  return {
    user: data,
    role,
    loading,
    error,
    isAuthenticated,
  };
};