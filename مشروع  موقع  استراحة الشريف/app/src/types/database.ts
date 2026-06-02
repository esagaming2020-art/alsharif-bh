export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          full_name: string;
          username: string;
          email: string;
          phone: string | null;
          password_hash: string;
          role: 'user' | 'manager' | 'admin' | 'super_admin';
          country: string | null;
          language: string;
          avatar_url: string | null;
          is_active: boolean;
          age_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          username: string;
          email: string;
          phone?: string | null;
          password_hash: string;
          role?: 'user' | 'manager' | 'admin' | 'super_admin';
          country?: string | null;
          language?: string;
          avatar_url?: string | null;
          is_active?: boolean;
          age_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['users']['Insert']>;
      };
      resorts: {
        Row: {
          id: string;
          name: string;
          name_en: string | null;
          description: string | null;
          description_en: string | null;
          base_price: number;
          image_url: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          name_en?: string | null;
          description?: string | null;
          description_en?: string | null;
          base_price?: number;
          image_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['resorts']['Insert']>;
      };
      bedrooms: {
        Row: {
          id: string;
          resort_id: string;
          name: string;
          name_en: string | null;
          description: string | null;
          description_en: string | null;
          price: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          resort_id: string;
          name: string;
          name_en?: string | null;
          description?: string | null;
          description_en?: string | null;
          price?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['bedrooms']['Insert']>;
      };
      games_rooms: {
        Row: {
          id: string;
          resort_id: string;
          name: string;
          name_en: string | null;
          description: string | null;
          description_en: string | null;
          price: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          resort_id: string;
          name: string;
          name_en?: string | null;
          description?: string | null;
          description_en?: string | null;
          price?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['games_rooms']['Insert']>;
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          resort_id: string;
          bedroom_id: string | null;
          games_room_id: string | null;
          booking_date: string;
          start_time: string;
          end_time: string;
          guest_count: number;
          total_price: number;
          discount_code: string | null;
          discount_amount: number;
          final_price: number;
          status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          payment_status: 'pending' | 'paid' | 'refunded';
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          resort_id: string;
          bedroom_id?: string | null;
          games_room_id?: string | null;
          booking_date: string;
          start_time: string;
          end_time: string;
          guest_count?: number;
          total_price?: number;
          discount_code?: string | null;
          discount_amount?: number;
          final_price?: number;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          payment_status?: 'pending' | 'paid' | 'refunded';
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['bookings']['Insert']>;
      };
      reviews: {
        Row: {
          id: string;
          user_id: string;
          user_name: string;
          rating: number;
          comment: string;
          status: 'pending' | 'approved' | 'rejected';
          admin_reply: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          user_name: string;
          rating: number;
          comment: string;
          status?: 'pending' | 'approved' | 'rejected';
          admin_reply?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['reviews']['Insert']>;
      };
      gallery_posts: {
        Row: {
          id: string;
          user_id: string;
          user_name: string;
          image_url: string;
          description: string | null;
          description_en: string | null;
          status: 'pending' | 'approved' | 'rejected';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          user_name: string;
          image_url: string;
          description?: string | null;
          description_en?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['gallery_posts']['Insert']>;
      };
      discount_codes: {
        Row: {
          id: string;
          code: string;
          type: 'percentage' | 'fixed';
          value: number;
          expiry_date: string | null;
          usage_limit: number | null;
          usage_count: number;
          max_users: number | null;
          current_users: number;
          is_active: boolean;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          type: 'percentage' | 'fixed';
          value: number;
          expiry_date?: string | null;
          usage_limit?: number | null;
          usage_count?: number;
          max_users?: number | null;
          current_users?: number;
          is_active?: boolean;
          created_by?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['discount_codes']['Insert']>;
      };
      settings: {
        Row: {
          id: string;
          key: string;
          value: string | null;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value?: string | null;
          updated_by?: string | null;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['settings']['Insert']>;
      };
      security_settings: {
        Row: {
          id: string;
          security_code: string;
          code_enabled: boolean;
          manager_restrictions: Json;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          security_code?: string;
          code_enabled?: boolean;
          manager_restrictions?: Json;
          updated_by?: string | null;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['security_settings']['Insert']>;
      };
      cancellation_requests: {
        Row: {
          id: string;
          booking_id: string;
          user_id: string;
          reason: string | null;
          status: 'pending' | 'approved' | 'rejected';
          handled_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          user_id: string;
          reason?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          handled_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['cancellation_requests']['Insert']>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          message: string;
          type?: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['notifications']['Insert']>;
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}
