export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  hash: string;
  previousHash: string;
};

export type ChainStatus = 'Validating' | 'Chain Valid' | 'Chain Tampered';
