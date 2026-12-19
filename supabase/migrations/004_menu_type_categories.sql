-- ============================================================================
-- Migration: 004_menu_type_categories.sql
-- Adds menu_type separation ('veg' | 'nonveg') to public.menu_categories
-- for the 14 Vegetarian categories and 4 Non-Vegetarian categories.
-- ============================================================================

alter table if exists public.menu_categories
  add column if not exists menu_type text not null default 'veg';

create index if not exists idx_menu_categories_type
  on public.menu_categories (menu_type, display_order);

update public.menu_categories
set menu_type = 'nonveg'
where id like 'nv-%';
