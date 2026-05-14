export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      kitchens: {
        Row: {
          id: string
          name: string
          qr_token: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          qr_token?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          qr_token?: string
          created_at?: string
        }
      }
      users: {
        Row: {
          id: string
          kitchen_id: string | null
          email: string
          role: string
          created_at: string
        }
        Insert: {
          id: string
          kitchen_id?: string | null
          email: string
          role?: string
          created_at?: string
        }
        Update: {
          id?: string
          kitchen_id?: string | null
          email?: string
          role?: string
          created_at?: string
        }
      }
      suppliers: {
        Row: {
          id: string
          kitchen_id: string
          name: string
          email: string | null
          phone: string | null
          created_at: string
        }
        Insert: {
          id?: string
          kitchen_id: string
          name: string
          email?: string | null
          phone?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          kitchen_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          kitchen_id: string
          name: string
          unit: string
          default_supplier_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          kitchen_id: string
          name: string
          unit: string
          default_supplier_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          kitchen_id?: string
          name?: string
          unit?: string
          default_supplier_id?: string | null
          created_at?: string
        }
      }
      product_suppliers: {
        Row: {
          id: string
          product_id: string
          supplier_id: string
          supplier_product_name: string | null
        }
        Insert: {
          id?: string
          product_id: string
          supplier_id: string
          supplier_product_name?: string | null
        }
        Update: {
          id?: string
          product_id?: string
          supplier_id?: string
          supplier_product_name?: string | null
        }
      }
      order_requests: {
        Row: {
          id: string
          kitchen_id: string
          product_id: string
          quantity: number
          notes: string | null
          requested_by: string | null
          status: 'pending' | 'ordered'
          created_at: string
        }
        Insert: {
          id?: string
          kitchen_id: string
          product_id: string
          quantity: number
          notes?: string | null
          requested_by?: string | null
          status?: 'pending' | 'ordered'
          created_at?: string
        }
        Update: {
          id?: string
          kitchen_id?: string
          product_id?: string
          quantity?: number
          notes?: string | null
          requested_by?: string | null
          status?: 'pending' | 'ordered'
          created_at?: string
        }
      }
      purchase_orders: {
        Row: {
          id: string
          kitchen_id: string
          supplier_id: string
          delivery_date: string
          status: 'draft' | 'sent'
          sent_at: string | null
          created_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          kitchen_id: string
          supplier_id: string
          delivery_date: string
          status?: 'draft' | 'sent'
          sent_at?: string | null
          created_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          kitchen_id?: string
          supplier_id?: string
          delivery_date?: string
          status?: 'draft' | 'sent'
          sent_at?: string | null
          created_by?: string | null
          created_at?: string
        }
      }
      purchase_order_items: {
        Row: {
          id: string
          purchase_order_id: string
          product_id: string
          quantity: number
        }
        Insert: {
          id?: string
          purchase_order_id: string
          product_id: string
          quantity: number
        }
        Update: {
          id?: string
          purchase_order_id?: string
          product_id?: string
          quantity?: number
        }
      }
    }
  }
}

export type Kitchen = Database['public']['Tables']['kitchens']['Row']
export type User = Database['public']['Tables']['users']['Row']
export type Supplier = Database['public']['Tables']['suppliers']['Row']
export type Product = Database['public']['Tables']['products']['Row']
export type ProductSupplier = Database['public']['Tables']['product_suppliers']['Row']
export type OrderRequest = Database['public']['Tables']['order_requests']['Row']
export type PurchaseOrder = Database['public']['Tables']['purchase_orders']['Row']
export type PurchaseOrderItem = Database['public']['Tables']['purchase_order_items']['Row']
