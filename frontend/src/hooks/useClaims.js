import { useCallback } from 'react';
import useClaimStore from '../store/claimStore';
import { claimService } from '../services/claimService';

const useClaims = () => {
  const { claims, setClaims, isLoading, setLoading, setError, selectedClaim, setSelectedClaim } = useClaimStore();

  const fetchMyClaims = useCallback(async () => {
    setLoading(true);
    try {
      const data = await claimService.getMyClaims();
      if (data.success) {
        setClaims(data.claims);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [setClaims, setLoading, setError]);

  const fetchAllClaims = useCallback(async () => {
    setLoading(true);
    try {
      const data = await claimService.getAllClaims();
      if (data.success) {
        setClaims(data.claims);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [setClaims, setLoading, setError]);

  const getClaimDetails = useCallback(async (id, phone) => {
    setLoading(true);
    try {
      const data = await claimService.trackClaim(id, phone);
      if (data.success) {
        setSelectedClaim(data);
        return { success: true, data };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Error tracking claim' };
    } finally {
      setLoading(false);
    }
  }, [setSelectedClaim, setLoading]);

  return {
    claims,
    setClaims,
    selectedClaim,
    isLoading,
    fetchMyClaims,
    fetchAllClaims,
    getClaimDetails
  };
};

export default useClaims;
