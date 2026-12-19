'use client'

import React, { useState, useEffect } from 'react'
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Sparkles,
  Flame,
  ChefHat,
  Filter,
  Eye,
  EyeOff,
  AlertTriangle,
  RefreshCw,
  UtensilsCrossed,
  Leaf,
  Drumstick,
} from 'lucide-react'
import { MenuItemRecord, MenuCategoryRecord } from '@/lib/cms-store'

type AdminMenuType = 'veg' | 'nonveg'

function getCategoryMenuType(cat?: MenuCategoryRecord | null): AdminMenuType {
  if (!cat) return 'veg'
  return cat.menuType === 'nonveg' || cat.id.startsWith('nv-') ? 'nonveg' : 'veg'
}

export default function MenuManagementPage() {
  const [categories, setCategories] = useState<MenuCategoryRecord[]>([])
  const [items, setItems] = useState<MenuItemRecord[]>([])
  const [loading, setLoading] = useState(true)

  // Two-level Filters (Menu Type -> Category)
  const [activeMenuType, setActiveMenuType] = useState<AdminMenuType>('veg')
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterSignatureOnly, setFilterSignatureOnly] = useState(false)

  // Modals
  const [editingItem, setEditingItem] = useState<MenuItemRecord | null>(null)
  const [isNewItemModal, setIsNewItemModal] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<MenuItemRecord | null>(null)
  const [editingCategory, setEditingCategory] = useState<MenuCategoryRecord | null>(null)
  const [toastMessage, setToastMessage] = useState('')
  const [modalError, setModalError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Form State for Add / Edit Item
  const [formData, setFormData] = useState({
    id: '',
    menuType: 'veg' as AdminMenuType,
    categoryId: 'sweets',
    nameEn: '',
    nameTa: '',
    descEn: '',
    descTa: '',
    badge: '',
    isSignature: false,
    isLive: false,
    isVeg: true,
    active: true,
  })

  // Category form state (Edit)
  const [categoryFormData, setCategoryFormData] = useState({
    id: '',
    nameEn: '',
    nameTa: '',
    badge: '',
  })

  // Add New Category modal state
  const [isNewCategoryModal, setIsNewCategoryModal] = useState(false)
  const [newCategoryError, setNewCategoryError] = useState('')
  const [newCategoryForm, setNewCategoryForm] = useState({
    menuType: 'veg' as AdminMenuType,
    nameEn: '',
    nameTa: '',
    order: '',
  })

  const fetchMenu = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/menu')
      if (res.ok) {
        const data = await res.json()
        if (data.success) {
          setCategories(data.categories || [])
          setItems(data.items || [])
        }
      }
    } catch (e) {
      console.error('Error fetching menu:', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMenu()
  }, [])

  useEffect(() => {
    if (toastMessage) {
      const t = setTimeout(() => setToastMessage(''), 3500)
      return () => clearTimeout(t)
    }
  }, [toastMessage])

  const getItemMenuType = (item: MenuItemRecord): AdminMenuType => {
    const itemCat = categories.find((c) => c.id === item.categoryId)
    if (itemCat) return getCategoryMenuType(itemCat)
    if (item.isVeg === false || String(item.categoryId || '').startsWith('nv-')) return 'nonveg'
    return 'veg'
  }

  const vegCategories = categories.filter((c) => getCategoryMenuType(c) === 'veg')
  const nonVegCategories = categories.filter((c) => getCategoryMenuType(c) === 'nonveg')
  const visibleCategories = activeMenuType === 'veg' ? vegCategories : nonVegCategories

  const vegItemsCount = items.filter((item) => getItemMenuType(item) === 'veg').length
  const nonVegItemsCount = items.filter((item) => getItemMenuType(item) === 'nonveg').length
  const menuTypeItems = items.filter((item) => getItemMenuType(item) === activeMenuType)

  const modalCompatibleCategories = categories.filter(
    (c) => getCategoryMenuType(c) === formData.menuType
  )

  const handleSelectMenuType = (nextType: AdminMenuType) => {
    if (nextType === activeMenuType) return
    setActiveMenuType(nextType)
    setActiveCategoryId('all')
  }

  const handleModalMenuTypeChange = (nextType: AdminMenuType) => {
    if (nextType === formData.menuType) return
    setModalError('')
    setFormData((prev) => ({
      ...prev,
      menuType: nextType,
      isVeg: nextType === 'veg',
      categoryId: '',
    }))
  }

  // Open Add Modal
  const openAddModal = () => {
    const targetType: AdminMenuType = activeMenuType || 'veg'
    const compatibleCats = categories.filter((c) => getCategoryMenuType(c) === targetType)
    const activeCatObj = compatibleCats.find((c) => c.id === activeCategoryId)
    const defaultCategoryId =
      activeCategoryId !== 'all' && activeCatObj
        ? activeCatObj.id
        : compatibleCats[0]?.id || ''

    setModalError('')
    setFormData({
      id: `dish-${Date.now()}`,
      menuType: targetType,
      categoryId: defaultCategoryId,
      nameEn: '',
      nameTa: '',
      descEn: '',
      descTa: '',
      badge: '',
      isSignature: false,
      isLive: false,
      isVeg: targetType === 'veg',
      active: true,
    })
    setIsNewItemModal(true)
  }

  // Open Edit Modal
  const openEditModal = (item: MenuItemRecord) => {
    const existingType = getItemMenuType(item)
    setModalError('')
    setEditingItem(item)
    setFormData({
      id: item.id,
      menuType: existingType,
      categoryId: item.categoryId,
      nameEn: item.nameEn,
      nameTa: item.nameTa,
      descEn: item.descEn || '',
      descTa: item.descTa || '',
      badge: item.badge || '',
      isSignature: Boolean(item.isSignature),
      isLive: Boolean(item.isLive),
      isVeg: existingType === 'veg',
      active: item.active !== false,
    })
  }

  // Submit Dish (Create or Update)
  const handleSaveDish = async (e: React.FormEvent) => {
    e.preventDefault()
    setModalError('')

    const selectedCat = categories.find((c) => c.id === formData.categoryId)
    if (!formData.categoryId || !selectedCat) {
      setModalError('Please select a compatible Target Category for the selected Menu Type.')
      return
    }
    if (getCategoryMenuType(selectedCat) !== formData.menuType) {
      setModalError(
        `Invalid selection: "${selectedCat.nameEn}" does not belong to the ${
          formData.menuType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'
        } menu.`
      )
      return
    }
    if (!formData.nameEn.trim() || !formData.nameTa.trim()) {
      setModalError('Please enter both English and Tamil dish names.')
      return
    }

    const payload = {
      id: formData.id,
      categoryId: formData.categoryId,
      nameEn: formData.nameEn.trim(),
      nameTa: formData.nameTa.trim(),
      descEn: formData.descEn.trim(),
      descTa: formData.descTa.trim(),
      badge: formData.badge.trim(),
      isSignature: formData.isSignature,
      isLive: formData.isLive,
      isVeg: formData.menuType === 'veg',
      active: formData.active,
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/admin/menu', {
        method: isNewItemModal ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()
      if (res.ok && data.success && data.item) {
        if (isNewItemModal) {
          setItems((prev) => [data.item, ...prev])
          setToastMessage(`Dish "${payload.nameEn}" added to menu catalog!`)
        } else {
          setItems((prev) => prev.map((i) => (i.id === payload.id ? data.item : i)))
          setToastMessage(`Dish "${payload.nameEn}" updated successfully!`)
        }
        setIsNewItemModal(false)
        setEditingItem(null)
        setModalError('')
      } else {
        setModalError(data?.error || 'Failed to save dish. Please check your entries and try again.')
      }
    } catch (err) {
      console.error(err)
      setModalError('Unable to save dish due to a network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // Delete Dish
  const handleDeleteDish = async () => {
    if (!itemToDelete) return
    setSubmitting(true)
    try {
      const res = await fetch(`/api/admin/menu?id=${itemToDelete.id}`, { method: 'DELETE' })
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== itemToDelete.id))
        setToastMessage(`Dish deleted permanently.`)
        setItemToDelete(null)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  // Toggle Active Status
  const handleToggleActive = async (item: MenuItemRecord) => {
    const updated = { ...item, active: item.active === false ? true : false }
    try {
      const res = await fetch('/api/admin/menu', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      })
      if (res.ok) {
        setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)))
        setToastMessage(`Dish ${updated.active ? 'published' : 'hidden'} on public menu.`)
      }
    } catch (e) {
      console.error(e)
    }
  }

  // Save Category Edit
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCategory) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/admin/menu', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'category',
          iconName: editingCategory.iconName,
          order: editingCategory.order,
          active: editingCategory.active,
          ...categoryFormData,
        }),
      })
      if (res.ok) {
        setCategories((prev) =>
          prev.map((c) => (c.id === categoryFormData.id ? { ...c, ...categoryFormData } : c))
        )
        setToastMessage(`Category "${categoryFormData.nameEn}" updated!`)
        setEditingCategory(null)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  // Compute next sensible display order for a menu type
  const getNextOrderForMenuType = (menuType: AdminMenuType): number => {
    const typeCats = menuType === 'veg' ? vegCategories : nonVegCategories
    const maxOrder = typeCats.reduce(
      (max, c) => Math.max(max, Number(c.order) || 0),
      menuType === 'veg' ? 0 : 14
    )
    return maxOrder + 1
  }

  // Open Add New Category Modal (inherits currently selected menu type)
  const openAddCategoryModal = () => {
    const inheritedType: AdminMenuType = activeMenuType === 'nonveg' ? 'nonveg' : 'veg'
    setNewCategoryError('')
    setNewCategoryForm({
      menuType: inheritedType,
      nameEn: '',
      nameTa: '',
      order: '',
    })
    setIsNewCategoryModal(true)
  }

  // Create New Category with client + server validation
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    setNewCategoryError('')

    const targetType: AdminMenuType =
      newCategoryForm.menuType === 'nonveg' ? 'nonveg' : 'veg'
    const nameEn = newCategoryForm.nameEn.trim()
    const nameTa = newCategoryForm.nameTa.trim()

    if (!nameEn) {
      setNewCategoryError('Category Name (English) is required.')
      return
    }
    if (!nameTa) {
      setNewCategoryError('Category Name (தமிழ்) is required.')
      return
    }

    const sameTypeCats = targetType === 'veg' ? vegCategories : nonVegCategories
    const duplicate = sameTypeCats.find(
      (c) =>
        c.nameEn.trim().toLowerCase() === nameEn.toLowerCase() ||
        c.nameTa.trim() === nameTa
    )
    if (duplicate) {
      setNewCategoryError(
        `A ${targetType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} category named "${duplicate.nameEn}" already exists.`
      )
      return
    }

    let orderValue: number
    if (newCategoryForm.order.trim() !== '') {
      const parsed = Number(newCategoryForm.order)
      if (!Number.isFinite(parsed) || parsed < 0 || !Number.isInteger(parsed)) {
        setNewCategoryError('Display Order must be a whole number (0 or greater).')
        return
      }
      orderValue = parsed
    } else {
      orderValue = getNextOrderForMenuType(targetType)
    }

    const slug =
      nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'category'
    const baseId = targetType === 'nonveg' ? `nv-${slug}` : `veg-${slug}`
    const existingIds = new Set(categories.map((c) => c.id))
    let generatedId = baseId
    let suffix = 2
    while (existingIds.has(generatedId)) {
      generatedId = `${baseId}-${suffix}`
      suffix += 1
    }

    // Prevent accidental cross-menu ID mismatch
    if (
      (targetType === 'nonveg' && !generatedId.startsWith('nv-')) ||
      (targetType === 'veg' && generatedId.startsWith('nv-'))
    ) {
      setNewCategoryError('Invalid menu type and category ID association.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/admin/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'category',
          id: generatedId,
          menuType: targetType,
          nameEn,
          nameTa,
          iconName: targetType === 'nonveg' ? 'ChefHat' : 'Utensils',
          order: orderValue,
          active: true,
        }),
      })

      const data = await res.json()
      if (res.ok && data.success && data.category) {
        setCategories((prev) =>
          [...prev, data.category].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        )
        setToastMessage(
          `${targetType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} category "${data.category.nameEn}" created!`
        )
        setIsNewCategoryModal(false)
        setNewCategoryError('')
      } else {
        setNewCategoryError(
          data?.error || 'Failed to create category. Please verify details and try again.'
        )
      }
    } catch (err) {
      console.error(err)
      setNewCategoryError('Unable to create category due to a network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // Filtered dishes (scoped strictly to activeMenuType and optional activeCategoryId)
  const filteredDishes = menuTypeItems.filter((item) => {
    if (activeCategoryId !== 'all' && item.categoryId !== activeCategoryId) return false
    if (filterSignatureOnly && !item.isSignature) return false

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      const matchEn = item.nameEn.toLowerCase().includes(q)
      const matchTa = item.nameTa.toLowerCase().includes(q)
      const matchDesc = item.descEn?.toLowerCase().includes(q) || item.descTa?.toLowerCase().includes(q)
      const matchBadge = item.badge?.toLowerCase().includes(q)
      if (!matchEn && !matchTa && !matchDesc && !matchBadge) return false
    }

    return true
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: 'linear-gradient(135deg, #153d2d 0%, #0d281e 100%)',
            border: '1.5px solid #c4a365',
            color: '#faf8f1',
            padding: '12px 18px',
            borderRadius: '10px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            zIndex: 10000,
            fontSize: '0.86rem',
          }}
        >
          <Check size={16} style={{ color: '#10b981' }} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <h1
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '2rem',
              margin: '0 0 4px',
              color: '#153d2d',
              fontWeight: 700,
            }}
          >
            Menu CMS & Dish Catalog
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#6b756e' }}>
            Manage {visibleCategories.length}{' '}
            {activeMenuType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} categories and{' '}
            {menuTypeItems.length} dishes in English &amp; தமிழ்.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={fetchMenu}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              border: '1px solid #d1c7b7',
              color: '#153d2d',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
              transition: 'transform 0.15s ease',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <RefreshCw size={15} style={{ color: '#c4a365' }} />
            <span>Refresh</span>
          </button>

          <button
            onClick={openAddModal}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'linear-gradient(135deg, #c4a365 0%, #b38f4d 100%)',
              color: '#0d281e',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(196, 163, 101, 0.35)',
              transition: 'transform 0.15s ease',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <Plus size={16} />
            <span>Add New Dish</span>
          </button>
        </div>
      </div>

      {/* Two-Level Menu Type + Category Filter Container (Warm Surface with 3D Depth) */}
      <div
        className="admin-menu-filter-card"
        style={{
          background: '#ffffff',
          border: '1px solid #e3dcce',
          borderRadius: '14px',
          padding: '18px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: '0 4px 18px -2px rgba(21, 61, 45, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        }}
      >
        {/* Level 1: Primary Menu Type Selectors */}
        <div
          className="admin-menu-type-row"
          role="tablist"
          aria-label="Menu Type Filter"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMenuType === 'veg'}
            onClick={() => handleSelectMenuType('veg')}
            className={`admin-menu-type-btn veg ${activeMenuType === 'veg' ? 'active' : ''}`}
          >
            <span className="admin-menu-type-icon veg" aria-hidden="true">
              <Leaf size={16} />
            </span>
            <span className="admin-menu-type-copy">
              <strong>Vegetarian</strong>
              <small>
                {vegCategories.length} Categories · {vegItemsCount} Dishes
              </small>
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMenuType === 'nonveg'}
            onClick={() => handleSelectMenuType('nonveg')}
            className={`admin-menu-type-btn nonveg ${activeMenuType === 'nonveg' ? 'active' : ''}`}
          >
            <span className="admin-menu-type-icon nonveg" aria-hidden="true">
              <Drumstick size={16} />
            </span>
            <span className="admin-menu-type-copy">
              <strong>Non-Vegetarian</strong>
              <small>
                {nonVegCategories.length} Categories · {nonVegItemsCount} Dishes
              </small>
            </span>
          </button>
        </div>

        {/* Level 2: Dynamic Category Filter Header */}
        <div className="admin-cat-header-row">
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Filter by Category ({visibleCategories.length}{' '}
            {activeMenuType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} Categories)
          </span>

          <div className="admin-cat-header-actions">
            {activeCategoryId !== 'all' && (
              <button
                type="button"
                onClick={() => {
                  const cat = visibleCategories.find((c) => c.id === activeCategoryId)
                  if (cat) {
                    setEditingCategory(cat)
                    setCategoryFormData({
                      id: cat.id,
                      nameEn: cat.nameEn,
                      nameTa: cat.nameTa,
                      badge: cat.badge || '',
                    })
                  }
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#9e7f41',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  textDecoration: 'underline',
                }}
              >
                <Edit2 size={12} />
                <span>Edit Category Details</span>
              </button>
            )}

            <button
              type="button"
              onClick={openAddCategoryModal}
              className="admin-add-cat-btn"
            >
              <Plus size={14} />
              <span>Add New Category</span>
            </button>
          </div>
        </div>

        {/* Dynamic Category Chips for Selected Menu Type */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setActiveCategoryId('all')}
            style={{
              padding: '8px 16px',
              borderRadius: '24px',
              border: activeCategoryId === 'all' ? '1.5px solid #153d2d' : '1px solid #e3dcce',
              background: activeCategoryId === 'all' ? '#153d2d' : '#faf8f1',
              color: activeCategoryId === 'all' ? '#faf8f1' : '#153d2d',
              fontSize: '0.82rem',
              fontWeight: activeCategoryId === 'all' ? 700 : 500,
              cursor: 'pointer',
              boxShadow: activeCategoryId === 'all' ? '0 4px 12px rgba(21, 61, 45, 0.2)' : '0 2px 4px rgba(0,0,0,0.02)',
              transition: 'all 0.15s ease',
            }}
          >
            All Categories ({menuTypeItems.length})
          </button>

          {visibleCategories.map((cat) => {
            const active = activeCategoryId === cat.id
            const count = menuTypeItems.filter((i) => i.categoryId === cat.id).length
            const isNonVegCat = getCategoryMenuType(cat) === 'nonveg'

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 15px',
                  borderRadius: '24px',
                  border: active ? '1.5px solid #153d2d' : '1px solid #e3dcce',
                  background: active ? '#153d2d' : '#faf8f1',
                  color: active ? '#faf8f1' : '#153d2d',
                  fontSize: '0.82rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  boxShadow: active ? '0 4px 12px rgba(21, 61, 45, 0.2)' : '0 2px 4px rgba(0,0,0,0.02)',
                  transition: 'all 0.15s ease',
                }}
                onMouseOver={(e) => {
                  if (!active) {
                    e.currentTarget.style.borderColor = '#c4a365'
                    e.currentTarget.style.transform = 'translateY(-1px)'
                  }
                }}
                onMouseOut={(e) => {
                  if (!active) {
                    e.currentTarget.style.borderColor = '#e3dcce'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: isNonVegCat ? '#b91c1c' : '#15803d',
                    flexShrink: 0,
                  }}
                />
                <span>{cat.nameEn}</span>
                <span
                  style={{
                    background: active ? 'rgba(255, 255, 255, 0.2)' : '#e3dcce',
                    color: active ? '#ffffff' : '#153d2d',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: '10px',
                  }}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Search & Modifiers Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginTop: '6px' }}>
          <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9e7f41',
              }}
            />
            <input
              type="text"
              placeholder="Search dishes by English or Tamil name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 14px 9px 38px',
                background: '#ffffff',
                border: '1px solid #d1c7b7',
                borderRadius: '8px',
                color: '#1f2f25',
                fontSize: '0.86rem',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: '#153d2d', cursor: 'pointer', fontWeight: 600 }}>
            <input
              type="checkbox"
              checked={filterSignatureOnly}
              onChange={(e) => setFilterSignatureOnly(e.target.checked)}
              style={{ accentColor: '#153d2d' }}
            />
            <span>Signature Dishes Only</span>
          </label>
        </div>
      </div>

      {/* Dishes List Table Container (White Surface with 3D Depth) */}
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #e3dcce',
          borderRadius: '14px',
          overflow: 'hidden',
          boxShadow: '0 4px 20px -2px rgba(21, 61, 45, 0.07), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ background: '#faf8f1', borderBottom: '2px solid #e3dcce', color: '#153d2d' }}>
                <th style={{ padding: '14px 18px', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: '220px' }}>
                  Dish Name (English / தமிழ்)
                </th>
                <th style={{ padding: '14px 16px', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: '180px', width: '180px' }}>
                  Category
                </th>
                <th style={{ padding: '14px 16px', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: '160px' }}>
                  Tags & Badges
                </th>
                <th style={{ padding: '14px 16px', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Description
                </th>
                <th style={{ padding: '14px 16px', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', width: '110px' }}>
                  Status
                </th>
                <th style={{ padding: '14px 18px', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', textAlign: 'right', width: '140px' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: '#9e7f41' }}>
                    Loading menu catalog...
                  </td>
                </tr>
              ) : filteredDishes.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: '#6b756e' }}>
                    No dishes found matching your query.
                  </td>
                </tr>
              ) : (
                filteredDishes.map((dish) => {
                  const cat = categories.find((c) => c.id === dish.categoryId)

                  return (
                    <tr
                      key={dish.id}
                      style={{
                        borderBottom: '1px solid #f3efe5',
                        opacity: dish.active === false ? 0.6 : 1,
                        transition: 'background 0.12s',
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.background = '#faf8f1')}
                      onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td style={{ padding: '14px 18px', verticalAlign: 'middle' }}>
                        <div style={{ fontWeight: 700, color: '#153d2d', fontSize: '0.92rem' }}>
                          {dish.nameEn}
                        </div>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            color: '#9e7f41',
                            marginTop: '2px',
                            fontWeight: 600,
                          }}
                        >
                          {dish.nameTa}
                        </div>
                      </td>

                      <td style={{ padding: '14px 16px', verticalAlign: 'middle', whiteSpace: 'nowrap' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            fontSize: '0.76rem',
                            color: '#153d2d',
                            background: '#f4f8f5',
                            border: '1px solid #c8d8ce',
                            padding: '4px 10px',
                            borderRadius: '6px',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            lineHeight: 1.25,
                            letterSpacing: '0.01em',
                          }}
                        >
                          {cat?.nameEn || dish.categoryId}
                        </span>
                      </td>

                      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', alignItems: 'center' }}>
                          {dish.badge && (
                            <span
                              style={{
                                background: 'rgba(196, 163, 101, 0.15)',
                                border: '1px solid #c4a365',
                                color: '#854d0e',
                                fontSize: '0.68rem',
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontWeight: 700,
                                whiteSpace: 'nowrap',
                                letterSpacing: '0.02em',
                              }}
                            >
                              ★ {dish.badge}
                            </span>
                          )}
                          {dish.isSignature && (
                            <span
                              style={{
                                background: '#fefce8',
                                border: '1px solid #fde047',
                                color: '#854d0e',
                                fontSize: '0.68rem',
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontWeight: 700,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              <Sparkles size={10} style={{ color: '#ca8a04' }} />
                              Signature
                            </span>
                          )}
                          {dish.isLive && (
                            <span
                              style={{
                                background: '#fff7ed',
                                border: '1px solid #fed7aa',
                                color: '#c2410c',
                                fontSize: '0.68rem',
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontWeight: 700,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              <Flame size={10} style={{ color: '#ea580c' }} />
                              Live Counter
                            </span>
                          )}
                          {!dish.badge && !dish.isSignature && !dish.isLive && (
                            <span style={{ color: '#9ca3af', fontSize: '0.74rem' }}>—</span>
                          )}
                        </div>
                      </td>

                      <td style={{ padding: '14px 16px', maxWidth: '280px', verticalAlign: 'middle' }}>
                        <div
                          style={{
                            fontSize: '0.78rem',
                            color: '#6b756e',
                            lineHeight: 1.4,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                          title={dish.descEn}
                        >
                          {dish.descEn || dish.descTa || '—'}
                        </div>
                      </td>

                      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
                        <button
                          onClick={() => handleToggleActive(dish)}
                          title="Click to toggle visibility on website"
                          style={{
                            background: dish.active !== false ? '#ecfdf5' : '#fef2f2',
                            border: `1px solid ${dish.active !== false ? '#a7f3d0' : '#fecaca'}`,
                            color: dish.active !== false ? '#065f46' : '#991b1b',
                            padding: '3px 9px',
                            borderRadius: '12px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {dish.active !== false ? <Eye size={11} /> : <EyeOff size={11} />}
                          <span>{dish.active !== false ? 'Active' : 'Hidden'}</span>
                        </button>
                      </td>

                      <td style={{ padding: '14px 18px', textAlign: 'right', verticalAlign: 'middle' }}>
                        <div style={{ display: 'inline-flex', gap: '6px' }}>
                          <button
                            onClick={() => openEditModal(dish)}
                            title="Edit Dish"
                            style={{
                              padding: '6px 11px',
                              background: '#ffffff',
                              border: '1px solid #c4a365',
                              borderRadius: '6px',
                              color: '#153d2d',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                              boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                              transition: 'transform 0.12s ease',
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
                            onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                          >
                            <Edit2 size={13} style={{ color: '#9e7f41' }} />
                            <span>Edit</span>
                          </button>

                          <button
                            onClick={() => setItemToDelete(dish)}
                            title="Delete Dish"
                            style={{
                              padding: '6px 8px',
                              background: '#ffffff',
                              border: '1px solid #fecaca',
                              borderRadius: '6px',
                              color: '#b91c1c',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              transition: 'transform 0.12s ease',
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
                            onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL: ADD / EDIT DISH (WARM PALETTE & WHITE SURFACE) */}
      {/* ========================================================================= */}
      {(isNewItemModal || editingItem) && (
        <div
          className="admin-modal-overlay"
          onClick={() => {
            setIsNewItemModal(false)
            setEditingItem(null)
          }}
        >
          <div
            className="admin-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                padding: '16px 22px',
                borderBottom: '1px solid #f3efe5',
                background: 'linear-gradient(135deg, #153d2d 0%, #0d281e 100%)',
                color: '#faf8f1',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3 style={{ margin: 0, color: '#faf8f1', fontSize: '1.25rem', fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 700 }}>
                {isNewItemModal ? 'Add New Dish to Catalog' : `Edit Dish: ${editingItem?.nameEn}`}
              </h3>
              <button
                onClick={() => {
                  setIsNewItemModal(false)
                  setEditingItem(null)
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(250, 248, 241, 0.7)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDish} noValidate className="admin-modal-form">
              {modalError && (
                <div
                  role="alert"
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#991b1b',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                  <span>{modalError}</span>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Menu Type *
                </label>
                <div className="admin-modal-menu-type-grid" role="radiogroup" aria-label="Dish Menu Type">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={formData.menuType === 'veg'}
                    onClick={() => handleModalMenuTypeChange('veg')}
                    className={`admin-modal-type-btn veg ${formData.menuType === 'veg' ? 'active' : ''}`}
                  >
                    <Leaf size={15} style={{ color: '#15803d', flexShrink: 0 }} />
                    <span>Vegetarian</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={formData.menuType === 'nonveg'}
                    onClick={() => handleModalMenuTypeChange('nonveg')}
                    className={`admin-modal-type-btn nonveg ${formData.menuType === 'nonveg' ? 'active' : ''}`}
                  >
                    <Drumstick size={15} style={{ color: '#b91c1c', flexShrink: 0 }} />
                    <span>Non-Vegetarian</span>
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Target Category *
                </label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => {
                    setModalError('')
                    setFormData({ ...formData, categoryId: e.target.value })
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: formData.categoryId ? '#1f2f25' : '#6b756e',
                    fontSize: '0.88rem',
                    outline: 'none',
                    fontWeight: 600,
                    boxSizing: 'border-box',
                  }}
                >
                  <option value="">
                    -- Select {formData.menuType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} Category --
                  </option>
                  {modalCompatibleCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nameEn} ({c.nameTa})
                    </option>
                  ))}
                </select>
                {editingItem && !formData.categoryId && (
                  <p style={{ margin: '6px 0 0', fontSize: '0.76rem', color: '#9e7f41', fontWeight: 600 }}>
                    Menu type changed — select a compatible {formData.menuType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} category to continue.
                  </p>
                )}
              </div>

              <div className="admin-modal-grid-2col">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Dish Name (English) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pure Ghee Badam Halwa"
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      background: '#ffffff',
                      border: '1px solid #d1c7b7',
                      borderRadius: '8px',
                      color: '#1f2f25',
                      fontSize: '0.88rem',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Dish Name (தமிழ்) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="உதா. பாதாம் அல்வா"
                    value={formData.nameTa}
                    onChange={(e) => setFormData({ ...formData, nameTa: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      background: '#ffffff',
                      border: '1px solid #d1c7b7',
                      borderRadius: '8px',
                      color: '#1f2f25',
                      fontSize: '0.88rem',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              </div>

              <div className="admin-modal-grid-2col">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Description (English)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Brief description of flavours or ingredients..."
                    value={formData.descEn}
                    onChange={(e) => setFormData({ ...formData, descEn: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      background: '#ffffff',
                      border: '1px solid #d1c7b7',
                      borderRadius: '8px',
                      color: '#1f2f25',
                      fontSize: '0.86rem',
                      outline: 'none',
                      resize: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Description (தமிழ்)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="சுருக்கமான விளக்கம்..."
                    value={formData.descTa}
                    onChange={(e) => setFormData({ ...formData, descTa: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      background: '#ffffff',
                      border: '1px solid #d1c7b7',
                      borderRadius: '8px',
                      color: '#1f2f25',
                      fontSize: '0.86rem',
                      outline: 'none',
                      resize: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Badge Label (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Royal Sweet, Signature, Live Tawa, Chef Art"
                  value={formData.badge}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: '#1f2f25',
                    fontSize: '0.88rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', paddingTop: '8px', alignItems: 'center' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    borderRadius: '14px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    background: formData.menuType === 'veg' ? '#ecfdf5' : '#fef2f2',
                    border: `1px solid ${formData.menuType === 'veg' ? '#86efac' : '#fca5a5'}`,
                    color: formData.menuType === 'veg' ? '#166534' : '#991b1b',
                  }}
                >
                  {formData.menuType === 'veg' ? <Leaf size={13} /> : <Drumstick size={13} />}
                  <span>{formData.menuType === 'veg' ? 'Vegetarian Item' : 'Non-Vegetarian Item'}</span>
                </span>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: '#153d2d', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={formData.isSignature}
                    onChange={(e) => setFormData({ ...formData, isSignature: e.target.checked })}
                    style={{ accentColor: '#153d2d' }}
                  />
                  <span>Signature Dish</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: '#153d2d', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={formData.isLive}
                    onChange={(e) => setFormData({ ...formData, isLive: e.target.checked })}
                    style={{ accentColor: '#153d2d' }}
                  />
                  <span>Live Counter Dish</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: '#153d2d', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={formData.active}
                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                    style={{ accentColor: '#153d2d' }}
                  />
                  <span>Published on Website</span>
                </label>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '12px',
                  marginTop: '16px',
                  paddingTop: '16px',
                  borderTop: '1px solid #f3efe5',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsNewItemModal(false)
                    setEditingItem(null)
                  }}
                  style={{
                    padding: '8px 16px',
                    background: '#faf8f1',
                    border: '1px solid #d1c7b7',
                    borderRadius: '6px',
                    color: '#6b756e',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    padding: '8px 20px',
                    background: 'linear-gradient(135deg, #c4a365 0%, #b38f4d 100%)',
                    border: 'none',
                    borderRadius: '6px',
                    color: '#0d281e',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 12px rgba(196, 163, 101, 0.3)',
                  }}
                >
                  {submitting ? 'Saving...' : isNewItemModal ? 'Add Dish to Catalog' : 'Save Dish Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: EDIT CATEGORY */}
      {/* ========================================================================= */}
      {editingCategory && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(7, 23, 17, 0.75)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 9999,
          }}
          onClick={() => setEditingCategory(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '520px',
              background: '#ffffff',
              border: '1.5px solid #c4a365',
              borderRadius: '14px',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.35)',
              overflow: 'hidden',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #153d2d 0%, #0d281e 100%)',
                padding: '18px 22px',
                color: '#faf8f1',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3 style={{ margin: 0, color: '#faf8f1', fontSize: '1.15rem', fontWeight: 700 }}>
                Edit Category: {editingCategory.nameEn}
              </h3>
              <button
                onClick={() => setEditingCategory(null)}
                style={{ background: 'none', border: 'none', color: '#faf8f1', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Category Name (English)
                </label>
                <input
                  type="text"
                  required
                  value={categoryFormData.nameEn}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, nameEn: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: '#1f2f25',
                    fontSize: '0.88rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Category Name (தமிழ்)
                </label>
                <input
                  type="text"
                  required
                  value={categoryFormData.nameTa}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, nameTa: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: '#1f2f25',
                    fontSize: '0.88rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#153d2d', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Category Badge
                </label>
                <input
                  type="text"
                  value={categoryFormData.badge}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, badge: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: '#1f2f25',
                    fontSize: '0.88rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  style={{
                    padding: '8px 16px',
                    background: '#faf8f1',
                    border: '1px solid #d1c7b7',
                    borderRadius: '6px',
                    color: '#6b756e',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    padding: '8px 18px',
                    background: 'linear-gradient(135deg, #c4a365 0%, #b38f4d 100%)',
                    border: 'none',
                    borderRadius: '6px',
                    color: '#0d281e',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 12px rgba(196, 163, 101, 0.3)',
                  }}
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD NEW CATEGORY (INHERITS ACTIVE MENU TYPE) */}
      {/* ========================================================================= */}
      {isNewCategoryModal && (
        <div
          className="admin-modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(13, 40, 30, 0.72)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: '16px',
          }}
          onClick={() => !submitting && setIsNewCategoryModal(false)}
        >
          <div
            className="admin-modal-box"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-category-modal-title"
            style={{
              width: '100%',
              maxWidth: '480px',
              background: '#ffffff',
              border: '1.5px solid #c4a365',
              borderRadius: '14px',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.35)',
              overflow: 'hidden',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="admin-modal-header"
              style={{
                background: 'linear-gradient(135deg, #153d2d 0%, #0d281e 100%)',
                padding: '18px 22px',
                color: '#faf8f1',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3
                id="add-category-modal-title"
                style={{ margin: 0, color: '#faf8f1', fontSize: '1.15rem', fontWeight: 700 }}
              >
                Add New Category
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => !submitting && setIsNewCategoryModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#faf8f1',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form
              className="admin-modal-form"
              onSubmit={handleCreateCategory}
              noValidate
              style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              {/* Inherited Menu Type Indicator */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  flexWrap: 'wrap',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: newCategoryForm.menuType === 'nonveg' ? '#fef2f2' : '#f0fdf4',
                  border:
                    newCategoryForm.menuType === 'nonveg'
                      ? '1px solid #fecaca'
                      : '1px solid #bbf7d0',
                }}
              >
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: '#475569',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  Menu Type
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: newCategoryForm.menuType === 'nonveg' ? '#b91c1c' : '#15803d',
                  }}
                >
                  {newCategoryForm.menuType === 'nonveg' ? (
                    <>
                      <Drumstick size={15} />
                      <span>Non-Vegetarian Menu</span>
                    </>
                  ) : (
                    <>
                      <Leaf size={15} />
                      <span>Vegetarian Menu</span>
                    </>
                  )}
                </span>
              </div>

              {newCategoryError && (
                <div
                  role="alert"
                  style={{
                    padding: '10px 12px',
                    background: '#fef2f2',
                    border: '1px solid #fca5a5',
                    borderRadius: '8px',
                    color: '#b91c1c',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  {newCategoryError}
                </div>
              )}

              <div>
                <label
                  htmlFor="new-cat-name-en"
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#153d2d',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                  }}
                >
                  Category Name (English) *
                </label>
                <input
                  id="new-cat-name-en"
                  type="text"
                  required
                  placeholder={
                    newCategoryForm.menuType === 'nonveg'
                      ? 'e.g., Seafood Specials'
                      : 'e.g., Traditional Desserts'
                  }
                  value={newCategoryForm.nameEn}
                  onChange={(e) => {
                    if (newCategoryError) setNewCategoryError('')
                    setNewCategoryForm({ ...newCategoryForm, nameEn: e.target.value })
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: '#1f2f25',
                    fontSize: '0.88rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="new-cat-name-ta"
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#153d2d',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                  }}
                >
                  Category Name (தமிழ்) *
                </label>
                <input
                  id="new-cat-name-ta"
                  type="text"
                  required
                  placeholder={
                    newCategoryForm.menuType === 'nonveg'
                      ? 'எ.கா., கடல் உணவு சிறப்பு'
                      : 'எ.கா., பாரம்பரிய இனிப்புகள்'
                  }
                  value={newCategoryForm.nameTa}
                  onChange={(e) => {
                    if (newCategoryError) setNewCategoryError('')
                    setNewCategoryForm({ ...newCategoryForm, nameTa: e.target.value })
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: '#1f2f25',
                    fontSize: '0.88rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="new-cat-order"
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#153d2d',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                  }}
                >
                  Display Order (Optional)
                </label>
                <input
                  id="new-cat-order"
                  type="number"
                  min={0}
                  step={1}
                  placeholder={`Auto (${getNextOrderForMenuType(newCategoryForm.menuType)})`}
                  value={newCategoryForm.order}
                  onChange={(e) => {
                    if (newCategoryError) setNewCategoryError('')
                    setNewCategoryForm({ ...newCategoryForm, order: e.target.value })
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: '#ffffff',
                    border: '1px solid #d1c7b7',
                    borderRadius: '8px',
                    color: '#1f2f25',
                    fontSize: '0.88rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '10px',
                  marginTop: '8px',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setIsNewCategoryModal(false)}
                  style={{
                    padding: '9px 16px',
                    background: '#faf8f1',
                    border: '1px solid #d1c7b7',
                    borderRadius: '6px',
                    color: '#6b756e',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    padding: '9px 18px',
                    background: 'linear-gradient(135deg, #c4a365 0%, #b38f4d 100%)',
                    border: 'none',
                    borderRadius: '6px',
                    color: '#0d281e',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 12px rgba(196, 163, 101, 0.3)',
                  }}
                >
                  {submitting ? 'Creating...' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: DELETE CONFIRMATION */}
      {/* ========================================================================= */}
      {itemToDelete && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(7, 23, 17, 0.75)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 9999,
          }}
          onClick={() => setItemToDelete(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '440px',
              background: '#ffffff',
              border: '1.5px solid #fecaca',
              borderRadius: '14px',
              padding: '28px 24px',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.35)',
              textAlign: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: '#fef2f2',
                color: '#ef4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              <AlertTriangle size={28} />
            </div>

            <h3 style={{ margin: '0 0 8px', color: '#153d2d', fontSize: '1.25rem', fontWeight: 700 }}>
              Confirm Dish Deletion
            </h3>
            <p style={{ margin: '0 0 20px', fontSize: '0.86rem', color: '#6b756e', lineHeight: 1.5 }}>
              Are you sure you want to permanently remove <strong style={{ color: '#153d2d' }}>{itemToDelete.nameEn}</strong> from the catalog?
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button
                onClick={() => setItemToDelete(null)}
                style={{
                  padding: '10px 18px',
                  background: '#faf8f1',
                  border: '1px solid #d1c7b7',
                  borderRadius: '6px',
                  color: '#6b756e',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteDish}
                disabled={submitting}
                style={{
                  padding: '10px 20px',
                  background: '#ef4444',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#ffffff',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  cursor: submitting ? 'not-allowed' : 'pointer',
                }}
              >
                {submitting ? 'Deleting...' : 'Delete Dish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
