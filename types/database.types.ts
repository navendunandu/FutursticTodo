/**
 * Database Types
 * Generated from Supabase schema
 */

export interface Database {
  public: {
    Tables: {
      todo: {
        Row: {
          id: number;
          created_at: string;
          todo: string;
          is_complete: boolean | null;
        };
        Insert: {
          id?: number;
          created_at?: string;
          todo: string;
          is_complete?: boolean | null;
        };
        Update: {
          id?: number;
          created_at?: string;
          todo?: string;
          is_complete?: boolean | null;
        };
      };
    };
  };
}

/**
 * Todo Type - Simplified interface for application use
 */
export type Todo = Database['public']['Tables']['todo']['Row'];

/**
 * Todo Insert Type
 */
export type TodoInsert = Database['public']['Tables']['todo']['Insert'];

/**
 * Todo Update Type
 */
export type TodoUpdate = Database['public']['Tables']['todo']['Update'];
