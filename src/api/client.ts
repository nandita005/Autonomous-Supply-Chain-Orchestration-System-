import axios from 'axios';
import { Agent, GraphEdge, GraphNode, TimelineMessage } from '../data/mockData';

const API_URL = 'http://localhost:3000/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getAgents = async (): Promise<Agent[]> => {
    const response = await api.get('/agents');
    return response.data;
};

export const getNodes = async (): Promise<GraphNode[]> => {
    const response = await api.get('/nodes');
    return response.data;
};

export const getEdges = async (): Promise<{ edges: GraphEdge[], path: string[] }> => {
    const response = await api.get('/edges');
    return response.data;
};

export const getTimeline = async (): Promise<TimelineMessage[]> => {
    const response = await api.get('/timeline');
    return response.data;
};

export const getMetrics = async () => {
    const response = await api.get('/metrics');
    return response.data;
};

export const getExplanation = async () => {
    const response = await api.get('/explanation');
    return response.data;
};

export const getStatus = async (): Promise<{ disrupted: boolean }> => {
    const response = await api.get('/status');
    return response.data;
};

export const setStatus = async (disrupted: boolean): Promise<{ disrupted: boolean }> => {
    const response = await api.post('/status', { disrupted });
    return response.data;
};
