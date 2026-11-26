export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type UserRole = "customer" | "staff" | "manager" | "super_admin";
export type ProductStatus = "in_stock" | "out_of_stock" | "upcoming";
export type OrderStatus =
  "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
export type PaymentStatus = "unpaid" | "pending" | "paid" | "failed" | "refunded";
export type PaymentMethod = "cod" | "sslcommerz" | "bkash";
export type DeliveryMethod = "home_delivery" | "store_pickup";
export type LoyaltyTxType = "earn" | "redeem" | "admin_adjust" | "expire";
export type CouponType = "percentage" | "fixed";

export interface Database {
  public: {
    Tables: {
      divisions: {
        Row: { id: number; name_en: string; name_bn: string; slug: string };
        Insert: { id?: number; name_en: string; name_bn: string; slug: string };
        Update: { id?: number; name_en?: string; name_bn?: string; slug?: string };
        Relationships: [];
      };
      districts: {
        Row: { id: number; division_id: number; name_en: string; name_bn: string; slug: string };
        Insert: {
          id?: number;
          division_id: number;
          name_en: string;
          name_bn: string;
          slug: string;
        };
        Update: {
          id?: number;
          division_id?: number;
          name_en?: string;
          name_bn?: string;
          slug?: string;
        };
        Relationships: [];
      };
      upazilas: {
        Row: { id: number; district_id: number; name_en: string; name_bn: string; slug: string };
        Insert: {
          id?: number;
          district_id: number;
          name_en: string;
          name_bn: string;
          slug: string;
        };
        Update: {
          id?: number;
          district_id?: number;
          name_en?: string;
          name_bn?: string;
          slug?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          id: number;
          site_name: string;
          tagline_en: string;
          tagline_bn: string;
          hotline: string;
          support_email: string;
          address_en: string;
          address_bn: string;
          dhaka_delivery_fee: number;
          outside_dhaka_delivery_fee: number;
          free_delivery_threshold: number;
          loyalty_earn_rate: number;
          loyalty_point_value_bdt: number;
          emi_min_amount: number;
          social_links: Json;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["site_settings"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["site_settings"]["Row"]>;
        Relationships: [];
      };
      stores: {
        Row: {
          id: string;
          name_en: string;
          name_bn: string;
          slug: string;
          city: string;
          address_en: string;
          address_bn: string;
          phone: string;
          email: string | null;
          hours_en: string;
          hours_bn: string;
          latitude: number | null;
          longitude: number | null;
          map_url: string | null;
          is_pickup_available: boolean;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["stores"]["Row"],
          "id" | "created_at" | "updated_at"
        > & { id?: string };
        Update: Partial<Database["public"]["Tables"]["stores"]["Insert"]>;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          role: UserRole;
          loyalty_points: number;
          preferred_locale: "en" | "bn";
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          role?: UserRole;
          loyalty_points?: number;
          preferred_locale?: "en" | "bn";
          is_active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
        Relationships: [];
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          label: string;
          recipient_name: string;
          phone: string;
          division_id: number | null;
          district_id: number | null;
          upazila_id: number | null;
          street_address: string;
          postal_code: string | null;
          is_default: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["addresses"]["Row"],
          "id" | "created_at" | "updated_at"
        > & { id?: string };
        Update: Partial<Database["public"]["Tables"]["addresses"]["Insert"]>;
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          parent_id: string | null;
          name_en: string;
          name_bn: string;
          slug: string;
          description_en: string | null;
          description_bn: string | null;
          icon: string | null;
          image_url: string | null;
          is_featured: boolean;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          parent_id?: string | null;
          name_en: string;
          name_bn: string;
          slug: string;
          description_en?: string | null;
          description_bn?: string | null;
          icon?: string | null;
          image_url?: string | null;
          is_featured?: boolean;
          is_active?: boolean;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["categories"]["Insert"]>;
        Relationships: [];
      };
      brands: {
        Row: {
          id: string;
          name: string;
          slug: string;
          logo_url: string | null;
          description_en: string | null;
          description_bn: string | null;
          website: string | null;
          is_featured: boolean;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          logo_url?: string | null;
          description_en?: string | null;
          description_bn?: string | null;
          website?: string | null;
          is_featured?: boolean;
          is_active?: boolean;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["brands"]["Insert"]>;
        Relationships: [];
      };
      attribute_definitions: {
        Row: {
          id: string;
          key: string;
          label_en: string;
          label_bn: string;
          data_type: "text" | "number" | "select" | "boolean";
          unit: string | null;
          options: Json;
          is_filterable: boolean;
          is_comparable: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          label_en: string;
          label_bn: string;
          data_type?: "text" | "number" | "select" | "boolean";
          unit?: string | null;
          options?: Json;
          is_filterable?: boolean;
          is_comparable?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["attribute_definitions"]["Insert"]>;
        Relationships: [];
      };
      category_attributes: {
        Row: {
          category_id: string;
          attribute_id: string;
          sort_order: number;
          is_required: boolean;
        };
        Insert: {
          category_id: string;
          attribute_id: string;
          sort_order?: number;
          is_required?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["category_attributes"]["Insert"]>;
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          category_id: string;
          brand_id: string;
          name: string;
          name_bn: string | null;
          slug: string;
          sku: string;
          model: string | null;
          short_description_en: string | null;
          short_description_bn: string | null;
          description_en: string | null;
          description_bn: string | null;
          regular_price: number;
          price: number;
          status: ProductStatus;
          warranty: string;
          key_features: Json;
          is_featured: boolean;
          is_new_arrival: boolean;
          is_best_seller: boolean;
          is_emi_available: boolean;
          is_active: boolean;
          rating_avg: number;
          review_count: number;
          view_count: number;
          seo_title: string | null;
          seo_description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          brand_id: string;
          name: string;
          name_bn?: string | null;
          slug: string;
          sku: string;
          model?: string | null;
          short_description_en?: string | null;
          short_description_bn?: string | null;
          description_en?: string | null;
          description_bn?: string | null;
          regular_price: number;
          price: number;
          status?: ProductStatus;
          warranty?: string;
          key_features?: Json;
          is_featured?: boolean;
          is_new_arrival?: boolean;
          is_best_seller?: boolean;
          is_emi_available?: boolean;
          is_active?: boolean;
          seo_title?: string | null;
          seo_description?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
        Relationships: [];
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          url: string;
          alt_text: string | null;
          is_primary: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          url: string;
          alt_text?: string | null;
          is_primary?: boolean;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["product_images"]["Insert"]>;
        Relationships: [];
      };
      product_specs: {
        Row: {
          id: string;
          product_id: string;
          spec_group: string;
          spec_key: string;
          spec_value: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          product_id: string;
          spec_group?: string;
          spec_key: string;
          spec_value: string;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["product_specs"]["Insert"]>;
        Relationships: [];
      };
      product_variants: {
        Row: {
          id: string;
          product_id: string;
          sku: string;
          title: string;
          attributes: Json;
          price_delta: number;
          stock_qty: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          sku: string;
          title: string;
          attributes?: Json;
          price_delta?: number;
          stock_qty?: number;
          is_active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["product_variants"]["Insert"]>;
        Relationships: [];
      };
      inventory: {
        Row: {
          product_id: string;
          stock_qty: number;
          reserved_qty: number;
          low_stock_threshold: number;
          warehouse_location: string | null;
          updated_at: string;
        };
        Insert: {
          product_id: string;
          stock_qty?: number;
          reserved_qty?: number;
          low_stock_threshold?: number;
          warehouse_location?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["inventory"]["Insert"]>;
        Relationships: [];
      };
      coupons: {
        Row: {
          id: string;
          code: string;
          description_en: string | null;
          description_bn: string | null;
          discount_type: CouponType;
          discount_value: number;
          min_order_amount: number;
          max_discount_amount: number | null;
          usage_limit: number | null;
          used_count: number;
          per_user_limit: number;
          starts_at: string;
          expires_at: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          description_en?: string | null;
          description_bn?: string | null;
          discount_type?: CouponType;
          discount_value: number;
          min_order_amount?: number;
          max_discount_amount?: number | null;
          usage_limit?: number | null;
          used_count?: number;
          per_user_limit?: number;
          starts_at?: string;
          expires_at?: string | null;
          is_active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["coupons"]["Insert"]>;
        Relationships: [];
      };
      flash_sales: {
        Row: {
          id: string;
          title_en: string;
          title_bn: string;
          slug: string;
          banner_url: string | null;
          starts_at: string;
          ends_at: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title_en: string;
          title_bn: string;
          slug: string;
          banner_url?: string | null;
          starts_at: string;
          ends_at: string;
          is_active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["flash_sales"]["Insert"]>;
        Relationships: [];
      };
      flash_sale_items: {
        Row: {
          flash_sale_id: string;
          product_id: string;
          sale_price: number;
          stock_limit: number | null;
          sold_count: number;
        };
        Insert: {
          flash_sale_id: string;
          product_id: string;
          sale_price: number;
          stock_limit?: number | null;
          sold_count?: number;
        };
        Update: Partial<Database["public"]["Tables"]["flash_sale_items"]["Insert"]>;
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          user_id: string | null;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          delivery_method: DeliveryMethod;
          pickup_store_id: string | null;
          division_name: string | null;
          district_name: string | null;
          upazila_name: string | null;
          shipping_address: string;
          order_notes: string | null;
          internal_notes: string | null;
          payment_method: PaymentMethod;
          payment_status: PaymentStatus;
          status: OrderStatus;
          subtotal: number;
          delivery_fee: number;
          discount_amount: number;
          loyalty_points_used: number;
          loyalty_discount: number;
          loyalty_points_earned: number;
          coupon_id: string | null;
          coupon_code: string | null;
          total: number;
          loyalty_awarded: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["orders"]["Row"]> & {
          order_number: string;
          customer_name: string;
          customer_phone: string;
          shipping_address: string;
          subtotal: number;
          total: number;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Row"]>;
        Relationships: [];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          variant_id: string | null;
          product_name: string;
          variant_title: string | null;
          sku: string;
          unit_price: number;
          quantity: number;
          line_total: number;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["order_items"]["Row"], "id" | "created_at"> & {
          id?: string;
        };
        Update: Partial<Database["public"]["Tables"]["order_items"]["Insert"]>;
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          product_id: string;
          user_id: string | null;
          author_name: string;
          rating: number;
          title: string | null;
          comment: string;
          is_verified_purchase: boolean;
          is_approved: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          user_id?: string | null;
          author_name: string;
          rating: number;
          title?: string | null;
          comment: string;
          is_verified_purchase?: boolean;
          is_approved?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["reviews"]["Insert"]>;
        Relationships: [];
      };
      questions_answers: {
        Row: {
          id: string;
          product_id: string;
          user_id: string | null;
          asker_name: string;
          question: string;
          answer: string | null;
          answered_by: string | null;
          answered_at: string | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          user_id?: string | null;
          asker_name: string;
          question: string;
          answer?: string | null;
          answered_by?: string | null;
          answered_at?: string | null;
          is_published?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["questions_answers"]["Insert"]>;
        Relationships: [];
      };
      banners: {
        Row: {
          id: string;
          title_en: string;
          title_bn: string;
          subtitle_en: string | null;
          subtitle_bn: string | null;
          cta_text_en: string | null;
          cta_text_bn: string | null;
          cta_url: string | null;
          image_url: string;
          mobile_image_url: string | null;
          placement: "hero" | "promo_top" | "promo_mid" | "promo_bottom";
          sort_order: number;
          is_active: boolean;
          starts_at: string | null;
          ends_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title_en: string;
          title_bn: string;
          subtitle_en?: string | null;
          subtitle_bn?: string | null;
          cta_text_en?: string | null;
          cta_text_bn?: string | null;
          cta_url?: string | null;
          image_url: string;
          mobile_image_url?: string | null;
          placement?: "hero" | "promo_top" | "promo_mid" | "promo_bottom";
          sort_order?: number;
          is_active?: boolean;
          starts_at?: string | null;
          ends_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["banners"]["Insert"]>;
        Relationships: [];
      };
      blog_posts: {
        Row: {
          id: string;
          author_id: string | null;
          title_en: string;
          title_bn: string;
          slug: string;
          excerpt_en: string | null;
          excerpt_bn: string | null;
          content_en: string;
          content_bn: string;
          cover_image_url: string | null;
          category: string;
          tags: Json;
          is_published: boolean;
          published_at: string | null;
          seo_title: string | null;
          seo_description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_id?: string | null;
          title_en: string;
          title_bn: string;
          slug: string;
          excerpt_en?: string | null;
          excerpt_bn?: string | null;
          content_en: string;
          content_bn: string;
          cover_image_url?: string | null;
          category?: string;
          tags?: Json;
          is_published?: boolean;
          published_at?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["blog_posts"]["Insert"]>;
        Relationships: [];
      };
      pages: {
        Row: {
          id: string;
          slug: string;
          title_en: string;
          title_bn: string;
          content_en: string;
          content_bn: string;
          seo_title: string | null;
          seo_description: string | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title_en: string;
          title_bn: string;
          content_en: string;
          content_bn: string;
          seo_title?: string | null;
          seo_description?: string | null;
          is_published?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["pages"]["Insert"]>;
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: { id: string; email: string; is_active: boolean; created_at: string };
        Insert: { id?: string; email: string; is_active?: boolean };
        Update: { email?: string; is_active?: boolean };
        Relationships: [];
      };
      quote_requests: {
        Row: {
          id: string;
          user_id: string | null;
          company_name: string;
          contact_name: string;
          phone: string;
          email: string;
          requirements: string;
          estimated_budget: number | null;
          status: string;
          admin_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          company_name: string;
          contact_name: string;
          phone: string;
          email: string;
          requirements: string;
          estimated_budget?: number | null;
          status?: string;
          admin_notes?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["quote_requests"]["Insert"]>;
        Relationships: [];
      };
      stock_notifications: {
        Row: {
          id: string;
          product_id: string;
          email: string;
          phone: string | null;
          notified: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          email: string;
          phone?: string | null;
          notified?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["stock_notifications"]["Insert"]>;
        Relationships: [];
      };
      pc_builds: {
        Row: {
          id: string;
          user_id: string | null;
          share_code: string;
          name: string;
          total_price: number;
          estimated_wattage: number;
          is_public: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          share_code: string;
          name?: string;
          total_price?: number;
          estimated_wattage?: number;
          is_public?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["pc_builds"]["Insert"]>;
        Relationships: [];
      };
      pc_build_items: {
        Row: {
          id: string;
          build_id: string;
          slot: string;
          product_id: string;
          quantity: number;
        };
        Insert: {
          id?: string;
          build_id: string;
          slot: string;
          product_id: string;
          quantity?: number;
        };
        Update: Partial<Database["public"]["Tables"]["pc_build_items"]["Insert"]>;
        Relationships: [];
      };
      payments: {
        Row: {
          id: string;
          order_id: string;
          gateway: PaymentMethod;
          transaction_id: string | null;
          val_id: string | null;
          amount: number;
          currency: string;
          status: PaymentStatus;
          raw_payload: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          gateway: PaymentMethod;
          transaction_id?: string | null;
          val_id?: string | null;
          amount: number;
          currency?: string;
          status?: PaymentStatus;
          raw_payload?: Json;
        };
        Update: Partial<Database["public"]["Tables"]["payments"]["Insert"]>;
        Relationships: [];
      };
      order_status_history: {
        Row: {
          id: string;
          order_id: string;
          status: OrderStatus;
          note: string | null;
          changed_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          status: OrderStatus;
          note?: string | null;
          changed_by?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["order_status_history"]["Insert"]>;
        Relationships: [];
      };
      loyalty_transactions: {
        Row: {
          id: string;
          user_id: string;
          order_id: string | null;
          type: LoyaltyTxType;
          points: number;
          description: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          order_id?: string | null;
          type: LoyaltyTxType;
          points: number;
          description: string;
        };
        Update: Partial<Database["public"]["Tables"]["loyalty_transactions"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      product_status: ProductStatus;
      order_status: OrderStatus;
      payment_status: PaymentStatus;
      payment_method: PaymentMethod;
      delivery_method: DeliveryMethod;
      loyalty_tx_type: LoyaltyTxType;
      coupon_type: CouponType;
    };
  };
}
