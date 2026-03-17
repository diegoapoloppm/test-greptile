// ❌ VIOLATIONS OF TYPESCRIPT RULES

// ❌ Rule 1: Using 'any' type (prohibited)
const userData: any = {
  id: 1,
  name: "John",
  email: "john@example.com"
};

// ❌ Rule 1: Using 'any' in function parameters
function processUser(user: any): any {
  return user.name.toUpperCase();
}

// ❌ Rule 1: Using 'any' in arrays
const items: any[] = [
  { id: 1, type: "card" },
  { id: 2, type: "note" },
  { id: 3, type: "reminder" }
];

// ❌ Rule 3: Inline complex types instead of dedicated files
const user: { 
  id: number; 
  name: string; 
  email: string; 
  role: string; 
  active: boolean;
  permissions: Array<{
    resource: string;
    actions: string[];
  }>;
  createdAt: Date;
  updatedAt: Date;
} = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  role: "admin",
  active: true,
  permissions: [
    { resource: "cards", actions: ["read", "write", "delete"] },
    { resource: "users", actions: ["read"] }
  ],
  createdAt: new Date(),
  updatedAt: new Date()
};

// ❌ Rule 3: Another inline complex type in function
function processData(data: {
  items: Array<{
    id: number;
    title: string;
    content: string;
    category: string;
    tags: string[];
    metadata: {
      created: Date;
      modified: Date;
      version: number;
    };
  }>;
  options: {
    includeInactive: boolean;
    sortBy: string;
    limit: number;
    offset: number;
  };
}): {
  success: boolean;
  data: Array<{
    id: number;
    title: string;
    processedContent: string;
  }>;
  total: number;
  hasMore: boolean;
} {
  // Complex processing logic here
  return {
    success: true,
    data: [],
    total: 0,
    hasMore: false
  };
}

// ❌ Rule 3: Inline types in class properties
class BadCardManager {
  private cards: Array<{
    id: number;
    title: string;
    content: string;
    bgColor: string;
    textColor: string;
    createdAt: Date;
    tags: string[];
  }>;
  
  private config: {
    maxCards: number;
    animationDuration: number;
    autoSave: boolean;
    theme: 'light' | 'dark';
  };
  
  constructor() {
    this.cards = [];
    this.config = {
      maxCards: 100,
      animationDuration: 300,
      autoSave: true,
      theme: 'light'
    };
  }
  
  // ❌ Rule 1: Using 'any' in method parameter
  addCard(cardData: any): void {
    this.cards.push({
      ...cardData,
      createdAt: new Date(),
      tags: []
    });
  }
  
  // ❌ Rule 1: Using 'any' in return type
  getCardById(id: number): any {
    return this.cards.find(card => card.id === id);
  }
}

// ❌ Rule 3: Complex inline type in variable declaration
const complexConfig: {
  api: {
    baseUrl: string;
    version: string;
    timeout: number;
    retries: number;
    endpoints: {
      cards: string;
      users: string;
      auth: string;
    };
  };
  ui: {
    theme: 'light' | 'dark' | 'auto';
    language: string;
    animations: boolean;
    notifications: boolean;
  };
  features: {
    search: boolean;
    filters: boolean;
    export: boolean;
    import: boolean;
    sharing: boolean;
  };
} = {
  api: {
    baseUrl: "https://api.example.com",
    version: "v1",
    timeout: 5000,
    retries: 3,
    endpoints: {
      cards: "/cards",
      users: "/users",
      auth: "/auth"
    }
  },
  ui: {
    theme: 'light',
    language: 'en',
    animations: true,
    notifications: true
  },
  features: {
    search: true,
    filters: true,
    export: true,
    import: true,
    sharing: true
  }
};

// ❌ Rule 1: Using 'any' in generic type
const repository: any = {
  findAll: (): any[] => [],
  findById: (id: number): any => null,
  save: (entity: any): any => entity,
  delete: (id: number): boolean => true
};

// ❌ Rule 3: Inline interface in function signature
function createRepository<T>(
  items: Array<T & { id: number; created: Date; updated: Date }>
): {
  findAll: () => Array<T>;
  findById: (id: number) => T | null;
  save: (item: T) => T;
  delete: (id: number) => boolean;
} {
  return {
    findAll: () => items,
    findById: (id) => items.find(item => item.id === id) || null,
    save: (item) => item,
    delete: (id) => {
      const index = items.findIndex(item => item.id === id);
      if (index > -1) {
        items.splice(index, 1);
        return true;
      }
      return false;
    }
  };
}

export { userData, processUser, items, user, processData, BadCardManager, complexConfig, repository, createRepository };
