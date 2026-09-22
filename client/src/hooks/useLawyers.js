import { useState, useEffect, useCallback } from 'react';
import * as lawyerService from '../services/lawyerService';

export const useLawyers = (initialFilters = {}) => {
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);

  const fetchLawyers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await lawyerService.getLawyers({ ...filters, page });
      setLawyers(response.data.lawyers);
      setTotal(response.data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchLawyers();
  }, [fetchLawyers]);

  return { lawyers, loading, error, total, page, setPage, setFilters, refetch: fetchLawyers };
};

export const useLawyer = (id) => {
  const [lawyer, setLawyer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLawyer = async () => {
      try {
        const response = await lawyerService.getLawyerById(id);
        setLawyer(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchLawyer();
  }, [id]);

  return { lawyer, loading, error };
};

export const useLawyerReviews = (id, page = 1) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [avgRating, setAvgRating] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await lawyerService.getLawyerReviews(id, { page });
        setReviews(response.data.reviews);
        setAvgRating(response.data.avgRating);
        setTotal(response.data.total);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchReviews();
  }, [id, page]);

  return { reviews, loading, error, avgRating, total };
};
