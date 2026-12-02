export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          created_at: string
          expert_id: string | null
          id: string
          job_id: string
          notes: string | null
          payment_amount: number | null
          payment_date: string | null
          receipt_url: string | null
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expert_id?: string | null
          id?: string
          job_id: string
          notes?: string | null
          payment_amount?: number | null
          payment_date?: string | null
          receipt_url?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expert_id?: string | null
          id?: string
          job_id?: string
          notes?: string | null
          payment_amount?: number | null
          payment_date?: string | null
          receipt_url?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          admin_id: string | null
          application_id: string | null
          created_at: string
          id: string
          status: string | null
          subject: string | null
          updated_at: string
          user_id: string
          work_request_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          application_id?: string | null
          created_at?: string
          id?: string
          status?: string | null
          subject?: string | null
          updated_at?: string
          user_id: string
          work_request_id?: string | null
        }
        Update: {
          admin_id?: string | null
          application_id?: string | null
          created_at?: string
          id?: string
          status?: string | null
          subject?: string | null
          updated_at?: string
          user_id?: string
          work_request_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_work_request_id_fkey"
            columns: ["work_request_id"]
            isOneToOne: false
            referencedRelation: "work_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_education_levels: {
        Row: {
          created_at: string
          created_by: string | null
          display_name: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          display_name: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          display_name?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      cv_contact_messages: {
        Row: {
          company: string | null
          created_at: string
          cv_id: string
          id: string
          is_read: boolean
          message: string
          sender_email: string
          sender_name: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          cv_id: string
          id?: string
          is_read?: boolean
          message: string
          sender_email: string
          sender_name: string
        }
        Update: {
          company?: string | null
          created_at?: string
          cv_id?: string
          id?: string
          is_read?: boolean
          message?: string
          sender_email?: string
          sender_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "cv_contact_messages_cv_id_fkey"
            columns: ["cv_id"]
            isOneToOne: false
            referencedRelation: "user_cvs"
            referencedColumns: ["id"]
          },
        ]
      }
      cv_events: {
        Row: {
          created_at: string
          cv_id: string
          event_type: string
          id: string
          visitor_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cv_id: string
          event_type: string
          id?: string
          visitor_key: string
        }
        Update: {
          created_at?: string
          cv_id?: string
          event_type?: string
          id?: string
          visitor_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "cv_events_cv_id_fkey"
            columns: ["cv_id"]
            isOneToOne: false
            referencedRelation: "user_cvs"
            referencedColumns: ["id"]
          },
        ]
      }
      education_fields: {
        Row: {
          created_at: string
          created_by: string | null
          display_name: string
          education_level: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          display_name: string
          education_level: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          display_name?: string
          education_level?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      email_sender_config: {
        Row: {
          from_email: string
          from_name: string
          id: boolean
          reply_to: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          from_email: string
          from_name?: string
          id?: boolean
          reply_to?: string | null
          updated_at?: string
        }
        Update: {
          from_email?: string
          from_name?: string
          id?: boolean
          reply_to?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      global_seo_settings: {
        Row: {
          created_at: string
          default_meta_description: string | null
          default_meta_keywords: string | null
          default_meta_title: string | null
          default_og_description: string | null
          default_og_image_url: string | null
          default_og_title: string | null
          google_analytics_id: string | null
          google_search_console_verification: string | null
          id: string
          jobs_ad_html: string | null
          logo_url: string | null
          news_scroll_speed_seconds: number
          organization_name: string | null
          site_description: string | null
          site_title: string | null
          social_facebook: string | null
          social_instagram: string | null
          social_linkedin: string | null
          social_twitter: string | null
          social_youtube: string | null
          test_prep_banner_html: string | null
          test_prep_url: string | null
          updated_at: string
          website_name: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_meta_description?: string | null
          default_meta_keywords?: string | null
          default_meta_title?: string | null
          default_og_description?: string | null
          default_og_image_url?: string | null
          default_og_title?: string | null
          google_analytics_id?: string | null
          google_search_console_verification?: string | null
          id?: string
          jobs_ad_html?: string | null
          logo_url?: string | null
          news_scroll_speed_seconds?: number
          organization_name?: string | null
          site_description?: string | null
          site_title?: string | null
          social_facebook?: string | null
          social_instagram?: string | null
          social_linkedin?: string | null
          social_twitter?: string | null
          social_youtube?: string | null
          test_prep_banner_html?: string | null
          test_prep_url?: string | null
          updated_at?: string
          website_name?: string | null
          website_url?: string | null
        }
        Update: {
          created_at?: string
          default_meta_description?: string | null
          default_meta_keywords?: string | null
          default_meta_title?: string | null
          default_og_description?: string | null
          default_og_image_url?: string | null
          default_og_title?: string | null
          google_analytics_id?: string | null
          google_search_console_verification?: string | null
          id?: string
          jobs_ad_html?: string | null
          logo_url?: string | null
          news_scroll_speed_seconds?: number
          organization_name?: string | null
          site_description?: string | null
          site_title?: string | null
          social_facebook?: string | null
          social_instagram?: string | null
          social_linkedin?: string | null
          social_twitter?: string | null
          social_youtube?: string | null
          test_prep_banner_html?: string | null
          test_prep_url?: string | null
          updated_at?: string
          website_name?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      jobs: {
        Row: {
          advertisement_image: string | null
          advertisement_link: string | null
          bank_challan_fee: number
          created_at: string
          created_by: string | null
          department: string
          description: string | null
          domicile: string | null
          expert_fee: number
          gender_requirement: Database["public"]["Enums"]["gender_type"] | null
          id: string
          is_active: boolean
          last_date: string
          max_age: number
          min_age: number
          photocopy_fee: number
          post_office_fee: number
          provinces: string[] | null
          required_education_fields: string[] | null
          required_education_levels: string[] | null
          slug: string | null
          test_preparation_available: boolean
          title: string
          total_fee: number | null
          total_seats: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advertisement_image?: string | null
          advertisement_link?: string | null
          bank_challan_fee?: number
          created_at?: string
          created_by?: string | null
          department: string
          description?: string | null
          domicile?: string | null
          expert_fee?: number
          gender_requirement?: Database["public"]["Enums"]["gender_type"] | null
          id?: string
          is_active?: boolean
          last_date: string
          max_age?: number
          min_age?: number
          photocopy_fee?: number
          post_office_fee?: number
          provinces?: string[] | null
          required_education_fields?: string[] | null
          required_education_levels?: string[] | null
          slug?: string | null
          test_preparation_available?: boolean
          title: string
          total_fee?: never
          total_seats?: number
          updated_at?: string
        }
        Update: {
          advertisement_image?: string | null
          advertisement_link?: string | null
          bank_challan_fee?: number
          created_at?: string
          created_by?: string | null
          department?: string
          description?: string | null
          domicile?: string | null
          expert_fee?: number
          gender_requirement?: Database["public"]["Enums"]["gender_type"] | null
          id?: string
          is_active?: boolean
          last_date?: string
          max_age?: number
          min_age?: number
          photocopy_fee?: number
          post_office_fee?: number
          provinces?: string[] | null
          required_education_fields?: string[] | null
          required_education_levels?: string[] | null
          slug?: string | null
          test_preparation_available?: boolean
          title?: string
          total_fee?: never
          total_seats?: number
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          attachment_name: string | null
          attachment_type: string | null
          attachment_url: string | null
          content: string
          conversation_id: string
          created_at: string
          id: string
          is_read: boolean | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          sender_id: string
        }
        Update: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      news_items: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          sort_order: number
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      notification_deliveries: {
        Row: {
          channel: string
          error: string | null
          id: string
          job_id: string | null
          sent_at: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          error?: string | null
          id?: string
          job_id?: string | null
          sent_at?: string
          status?: string
          user_id: string
        }
        Update: {
          channel?: string
          error?: string | null
          id?: string
          job_id?: string | null
          sent_at?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          created_at: string
          email_enabled: boolean
          frequency: string
          id: string
          paused: boolean
          push_enabled: boolean
          unsubscribe_token: string | null
          updated_at: string
          user_id: string
          whatsapp_enabled: boolean
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_enabled?: boolean
          frequency?: string
          id?: string
          paused?: boolean
          push_enabled?: boolean
          unsubscribe_token?: string | null
          updated_at?: string
          user_id: string
          whatsapp_enabled?: boolean
          whatsapp_number?: string | null
        }
        Update: {
          created_at?: string
          email_enabled?: boolean
          frequency?: string
          id?: string
          paused?: boolean
          push_enabled?: boolean
          unsubscribe_token?: string | null
          updated_at?: string
          user_id?: string
          whatsapp_enabled?: boolean
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          message: string
          reference_id: string | null
          reference_type: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          reference_id?: string | null
          reference_type?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          reference_id?: string | null
          reference_type?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          date_of_birth: string | null
          domicile: string | null
          education: Database["public"]["Enums"]["education_level"] | null
          full_name: string
          gender: Database["public"]["Enums"]["gender_type"] | null
          gmail: string | null
          id: string
          phone: string | null
          province: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          date_of_birth?: string | null
          domicile?: string | null
          education?: Database["public"]["Enums"]["education_level"] | null
          full_name: string
          gender?: Database["public"]["Enums"]["gender_type"] | null
          gmail?: string | null
          id?: string
          phone?: string | null
          province?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          date_of_birth?: string | null
          domicile?: string | null
          education?: Database["public"]["Enums"]["education_level"] | null
          full_name?: string
          gender?: Database["public"]["Enums"]["gender_type"] | null
          gmail?: string | null
          id?: string
          phone?: string | null
          province?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_config: {
        Row: {
          app_id: string | null
          id: boolean
          project_id: string | null
          service_account_json: string | null
          updated_at: string
          vapid_key: string | null
          web_api_key: string | null
        }
        ComputedFields: never
        Insert: {
          app_id?: string | null
          id?: boolean
          project_id?: string | null
          service_account_json?: string | null
          updated_at?: string
          vapid_key?: string | null
          web_api_key?: string | null
        }
        Update: {
          app_id?: string | null
          id?: boolean
          project_id?: string | null
          service_account_json?: string | null
          updated_at?: string
          vapid_key?: string | null
          web_api_key?: string | null
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          created_at: string
          fcm_token: string
          id: string
          last_seen_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fcm_token: string
          id?: string
          last_seen_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          fcm_token?: string
          id?: string
          last_seen_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      service_categories: {
        Row: {
          created_at: string
          created_by: string | null
          default_fee: number | null
          description: string | null
          display_name: string
          id: string
          is_active: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          default_fee?: number | null
          description?: string | null
          display_name: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          default_fee?: number | null
          description?: string | null
          display_name?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: []
      }
      team_applications: {
        Row: {
          created_at: string
          cv_path: string | null
          email: string
          full_name: string
          id: string
          message: string | null
          phone: string | null
          position: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cv_path?: string | null
          email: string
          full_name: string
          id?: string
          message?: string | null
          phone?: string | null
          position: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          cv_path?: string | null
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          phone?: string | null
          position?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_cvs: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          is_public: boolean
          name: string
          slug: string | null
          template: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          is_public?: boolean
          name?: string
          slug?: string | null
          template?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          is_public?: boolean
          name?: string
          slug?: string | null
          template?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_documents: {
        Row: {
          created_at: string
          document_type: string
          extracted_data: Json | null
          file_name: string
          file_url: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type: string
          extracted_data?: Json | null
          file_name: string
          file_url: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          document_type?: string
          extracted_data?: Json | null
          file_name?: string
          file_url?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      user_educations: {
        Row: {
          created_at: string
          education_field_id: string | null
          education_level: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          education_field_id?: string | null
          education_level: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          education_field_id?: string | null
          education_level?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_educations_education_field_id_fkey"
            columns: ["education_field_id"]
            isOneToOne: false
            referencedRelation: "education_fields"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      work_requests: {
        Row: {
          category_id: string | null
          created_at: string
          custom_description: string
          expert_id: string | null
          id: string
          notes: string | null
          payment_amount: number | null
          payment_date: string | null
          receipt_url: string | null
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          custom_description: string
          expert_id?: string | null
          id?: string
          notes?: string | null
          payment_amount?: number | null
          payment_date?: string | null
          receipt_url?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          custom_description?: string
          expert_id?: string | null
          id?: string
          notes?: string | null
          payment_amount?: number | null
          payment_date?: string | null
          receipt_url?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_requests_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_access_receipt_folder: {
        Args: { _folder: string; _write: boolean }
        Returns: boolean
      }
      cv_slugify: { Args: { raw: string }; Returns: string }
      eligible_users_for_job: { Args: { _job_id: string }; Returns: string[] }
      get_my_cv_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          cv_id: string
          cv_is_public: boolean
          cv_name: string
          cv_slug: string
          pdf_downloads: number
          total_messages: number
          total_views: number
          unique_views: number
          unread_messages: number
        }[]
      }
      get_public_cv: { Args: { _slug: string }; Returns: Json }
      get_public_seo_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_push_web_config: {
        Args: Record<PropertyKey, never>
        Returns: {
          app_id: string
          project_id: string
          vapid_key: string
          web_api_key: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_cv_public: { Args: { _cv_id: string }; Returns: boolean }
      is_public_cv_photo: { Args: { _path: string }; Returns: boolean }
      job_slugify: { Args: { raw: string }; Returns: string }
      owns_cv: { Args: { _cv_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "user" | "expert"
      application_status:
        | "pending"
        | "payment_received"
        | "expert_assigned"
        | "in_progress"
        | "applied"
        | "completed"
      education_level: "matric" | "intermediate" | "bachelor" | "master" | "phd"
      gender_type: "male" | "female" | "other"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "expert"],
      application_status: [
        "pending",
        "payment_received",
        "expert_assigned",
        "in_progress",
        "applied",
        "completed",
      ],
      education_level: ["matric", "intermediate", "bachelor", "master", "phd"],
      gender_type: ["male", "female", "other"],
    },
  },
} as const
