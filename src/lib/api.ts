import { User, AdhesionRequest, Publication, Message, Objectif, Accomplissement } from '../types';

export const api = {
  // Authentication / User endpoints
  auth: {
    getCurrentUser: async (): Promise<User | null> => {
      // Return representative session or fallback
      return null;
    },
  },

  // Member-restricted queries
  members: {
    list: async (): Promise<User[]> => {
      return [];
    },
    get: async (id: string): Promise<User | null> => {
      return null;
    }
  },

  // Publications feed
  publications: {
    list: async (): Promise<Publication[]> => {
      return [];
    },
    create: async (data: Partial<Publication>): Promise<Publication> => {
      return data as Publication;
    }
  },

  // Private chamber endpoints
  chambre: {
    getObjectives: async (memberId: string): Promise<Objectif[]> => {
      return [];
    },
    getAccomplishments: async (memberId: string): Promise<Accomplissement[]> => {
      return [];
    },
    getMessages: async (memberId: string): Promise<Message[]> => {
      return [];
    }
  }
};
