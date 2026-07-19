import { create } from 'zustand';

const useClaimStore = create((set) => ({
  claims: [],
  selectedClaim: null,
  isLoading: false,
  error: null,

  setClaims: (claims) => set({ claims }),
  setSelectedClaim: (selectedClaim) => set({ selectedClaim }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));

export default useClaimStore;
