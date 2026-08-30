import { useCallback } from 'react';
import roadmapApi from '../api/roadmapApi';
import useAsync from './useAsync';

export function useRoadmap() {
  const fetchRoadmap = useCallback(async () => {
    return roadmapApi.getRoadmap();
  }, []);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(fetchRoadmap, true, [], null);

  const updateNodeStatus = useCallback(async (nodeId, status) => {
    try {
      await roadmapApi.updateNodeStatus(nodeId, { status });
      mutate((prev) => {
        if (!prev || !prev.nodes) return prev;
        return {
          ...prev,
          nodes: prev.nodes.map((node) =>
            node.id === nodeId ? { ...node, status } : node
          ),
        };
      });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  const generateRoadmap = useCallback(async (preferences) => {
    try {
      const newRoadmap = await roadmapApi.generateRoadmap(preferences);
      mutate(newRoadmap);
      return { success: true, data: newRoadmap };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  return {
    roadmap: data,
    loading,
    error,
    isEmpty,
    refetch,
    updateNodeStatus,
    generateRoadmap,
  };
}

export default useRoadmap;
