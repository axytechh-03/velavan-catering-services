'use client'

import React, { useState, useMemo, useEffect, useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import {
  allMenuCategories,
  menuItems,
  nonVegMenuItems,
  MenuCategory,
  MenuItem,
  MenuType,
} from '@/data/menu'
import { MENU_BADGE_TRANSLATIONS_TA } from '@/data/translations'
import { useCard3DTilt } from '@/lib/motion/useCard3DTilt'
import {
  Sparkles,
  Soup,
  GlassWater,
  Utensils,
  Flame,
  Cookie,
  Wheat,
  ChefHat,
  UtensilsCrossed,
  CookingPot,
  IceCream,
  Salad,
  Coffee,
  Sandwich,
  ArrowLeft,
  ArrowRight,
  Search,
  X,
  LucideIcon,
} from 'lucide-react'

const iconByName: Record<string, LucideIcon> = {
  Sparkles,
  Soup,
  GlassWater,
  Utensils,
  Flame,
  Cookie,
  Wheat,
  ChefHat,
  UtensilsCrossed,
  Bowl: CookingPot,
  CookingPot,
  IceCream,
  Salad,
  Coffee,
  Sandwich,
}

// Dedicated icon map for each category
const categoryIconMap: Record<string, LucideIcon> = {
  sweets: Sparkles,
  soups: Soup,
  welcomeDrinks: GlassWater,
  idliBreakfast: Utensils,
  dosaRoast: Flame,
  biryaniPulao: Flame,
  starters: Cookie,
  rotisBreads: Wheat,
  graviesCurries: ChefHat,
  chutneysSambars: UtensilsCrossed,
  riceRasam: CookingPot,
  payasamDesserts: IceCream,
  lunchVegetables: Salad,
  beveragesPan: Coffee,
  'nv-starters': Flame,
  'nv-main-course': ChefHat,
  'nv-biryani-pulao': Flame,
  'nv-rolls-pasta-sandwiches': Sandwich,
}

// Subtle, elegant food-themed watermark illustrations for each menu category
const categoryWatermarkMap: Record<string, string> = {
  sweets: '/images/menu-watermarks/sweets.svg',
  soups: '/images/menu-watermarks/soups.svg',
  welcomeDrinks: '/images/menu-watermarks/welcome-drinks.svg',
  idliBreakfast: '/images/menu-watermarks/idli-breakfast.svg',
  dosaRoast: '/images/menu-watermarks/dosa-roast.svg',
  biryaniPulao: '/images/menu-watermarks/biryani-pulao.svg',
  starters: '/images/menu-watermarks/starters.svg',
  rotisBreads: '/images/menu-watermarks/rotis-breads.svg',
  graviesCurries: '/images/menu-watermarks/gravies-curries.svg',
  chutneysSambars: '/images/menu-watermarks/chutneys-sambars.svg',
  riceRasam: '/images/menu-watermarks/rice-rasam.svg',
  payasamDesserts: '/images/menu-watermarks/payasam-desserts.svg',
  lunchVegetables: '/images/menu-watermarks/lunch-vegetables.svg',
  beveragesPan: '/images/menu-watermarks/beverages-pan.svg',
  'nv-starters': '/images/menu-watermarks/starters.svg',
  'nv-main-course': '/images/menu-watermarks/gravies-curries.svg',
  'nv-biryani-pulao': '/images/menu-watermarks/biryani-pulao.svg',
  'nv-rolls-pasta-sandwiches': '/images/menu-watermarks/rotis-breads.svg',
}

interface MenuCategoryButtonProps {
  cat: MenuCategory
  idx: number
  dishCount: number
  language: string
  IconComponent: LucideIcon
  watermark: string
  onSelect: (id: string) => void
}

function MenuCategoryButton({
  cat,
  idx,
  dishCount,
  language,
  IconComponent,
  watermark,
  onSelect,
}: MenuCategoryButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null)
  useCard3DTilt(btnRef, { maxTilt: 6, scale: 1.02, speed: 350 })

  return (
    <button
      ref={btnRef}
      type="button"
      className="menu-category-card reveal-up is-revealed"
      style={{ transitionDelay: `${(idx % 4) * 0.08}s` }}
      onClick={() => onSelect(cat.id)}
      aria-label={`View ${cat.nameEn} dishes`}
    >
      <div className="cat-card-watermark" aria-hidden="true">
        <img
          src={watermark}
          alt=""
          className="cat-watermark-img"
          loading="lazy"
        />
      </div>

      <div className="cat-card-top">
        <div className="cat-icon-bubble">
          <IconComponent size={22} className="cat-icon" />
        </div>
        {cat.badge && (
          <span className="cat-badge-tag">
            {language === 'ta' ? MENU_BADGE_TRANSLATIONS_TA[cat.badge] || cat.badge : cat.badge}
          </span>
        )}
      </div>

      <div className="cat-card-body">
        <h3 className="cat-title serif">
          {language === 'ta' ? cat.nameTa : cat.nameEn}
        </h3>
        <div className="cat-subtitle">
          {language === 'ta' ? cat.nameEn : cat.nameTa}
        </div>
      </div>

      <div className="cat-card-footer">
        <span className="cat-count">
          {language === 'ta'
            ? `${dishCount} உணவு வகைகள்`
            : `${dishCount} Dishes`}
        </span>
        <span className="cat-action">
          {language === 'ta' ? 'காண்க' : 'View'}
          <ArrowRight size={14} className="cat-arrow" />
        </span>
      </div>
    </button>
  )
}

export function MenuSection() {
  const { language, t } = useLanguage()

  const [menuType, setMenuType] = useState<MenuType>('veg')
  const [categoriesList, setCategoriesList] = useState<MenuCategory[]>(allMenuCategories)
  const [itemsList, setItemsList] = useState<MenuItem[]>([...menuItems, ...nonVegMenuItems])

  // Fetch dynamic CMS data if available
  useEffect(() => {
    async function loadDynamicMenu() {
      try {
        const res = await fetch('/api/content?section=menu')
        if (res.ok) {
          const json = await res.json()
          if (json.success && json.data) {
            if (json.data.categories && json.data.categories.length > 0) {
              setCategoriesList(json.data.categories)
            }
            if (Array.isArray(json.data.items) && json.data.items.length > 0) {
              setItemsList(json.data.items)
            }
          }
        }
      } catch (e) {
        // Fallback silently to static menu
      }
    }
    loadDynamicMenu()
  }, [])

  // When null: renders the Category Overview Grid.
  // When a category ID string: renders ONLY that category's dishes.
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // Categories matching active menuType ('veg' by default, 'nonveg' when selected)
  const activeCategories = useMemo(() => {
    return categoriesList.filter((cat) => {
      const resolvedType: MenuType =
        cat.menuType === 'nonveg' || cat.id.startsWith('nv-') ? 'nonveg' : 'veg'
      return resolvedType === menuType
    })
  }, [categoriesList, menuType])

  // Items strictly isolated to active menuType categories
  const activeCategoryIds = useMemo(
    () => new Set(activeCategories.map((c) => c.id)),
    [activeCategories]
  )

  const activeItems = useMemo(() => {
    return itemsList.filter((item) => {
      if (!activeCategoryIds.has(item.categoryId)) return false
      if (menuType === 'veg') return item.isVeg !== false
      return true
    })
  }, [itemsList, activeCategoryIds, menuType])

  // Selected category object (strictly from active menuType categories)
  const selectedCategory = useMemo(() => {
    if (!selectedCategoryId) return null
    return activeCategories.find((c) => c.id === selectedCategoryId) || null
  }, [selectedCategoryId, activeCategories])

  // Current category index for prev/next navigation
  const currentIndex = useMemo(() => {
    if (!selectedCategoryId) return -1
    return activeCategories.findIndex((c) => c.id === selectedCategoryId)
  }, [selectedCategoryId, activeCategories])

  const prevCategory = currentIndex > 0 ? activeCategories[currentIndex - 1] : null
  const nextCategory =
    currentIndex >= 0 && currentIndex < activeCategories.length - 1
      ? activeCategories[currentIndex + 1]
      : null

  // Dishes belonging ONLY to the selected category
  const categoryDishes = useMemo(() => {
    if (!selectedCategoryId) return []
    return activeItems.filter((item) => item.categoryId === selectedCategoryId)
  }, [selectedCategoryId, activeItems])

  // Search only across the active menu type's items and categories
  const globalMatchingDishes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    if (!q) return []
    return activeItems.filter((dish) => {
      const matchEn = dish.nameEn.toLowerCase().includes(q)
      const matchTa = dish.nameTa.toLowerCase().includes(q)
      const matchDescEn = dish.descEn ? dish.descEn.toLowerCase().includes(q) : false
      const matchDescTa = dish.descTa ? dish.descTa.toLowerCase().includes(q) : false
      const cat = activeCategories.find((c) => c.id === dish.categoryId)
      const matchCatEn = cat ? cat.nameEn.toLowerCase().includes(q) : false
      const matchCatTa = cat ? cat.nameTa.toLowerCase().includes(q) : false
      return matchEn || matchTa || matchDescEn || matchDescTa || matchCatEn || matchCatTa
    })
  }, [searchQuery, activeItems, activeCategories])

  // Scroll smoothly to menu section top
  const scrollToMenuTop = () => {
    const el = document.getElementById('menu')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectMenuType = (nextType: MenuType) => {
    if (nextType === menuType) return
    setMenuType(nextType)
    setSelectedCategoryId(null)
    setSearchQuery('')
  }

  const handleSelectCategory = (catId: string) => {
    setSelectedCategoryId(catId)
    setSearchQuery('')
    scrollToMenuTop()
  }

  const handleBackToCategories = () => {
    setSelectedCategoryId(null)
    setSearchQuery('')
    scrollToMenuTop()
  }

  const getCategory = (catId: string) => {
    return activeCategories.find((c) => c.id === catId)
  }

  const resolveCategoryIcon = (cat: MenuCategory): LucideIcon => {
    return categoryIconMap[cat.id] || iconByName[cat.iconName] || Sparkles
  }

  const isSearching = searchQuery.trim().length > 0

  return (
    <section className="section menu-section" id="menu">
      <div className="container">
        {/* Section Header */}
        <div className="section-head reveal-up">
          <div className="eyebrow">{t.menuEyebrow}</div>
          <h2 className="serif">{t.menuTitle}</h2>
          <div className="gold-line center-line"></div>
          <p>{t.menuDesc}</p>
        </div>

        {/* =========================================================================
            VEGETARIAN / NON-VEGETARIAN MENU SELECTOR
           ========================================================================= */}
        <div className="menu-type-selector-wrap reveal-up" style={{ transitionDelay: '0.05s' }}>
          <div
            className="menu-type-selector"
            role="tablist"
            aria-label={language === 'ta' ? 'உணவு வகை தேர்வு' : 'Menu type selector'}
          >
            <button
              type="button"
              role="tab"
              aria-selected={menuType === 'veg'}
              className={`menu-type-btn ${menuType === 'veg' ? 'active' : ''}`}
              onClick={() => handleSelectMenuType('veg')}
            >
              <span className="menu-type-indicator veg" aria-hidden="true">
                <span className="menu-type-dot"></span>
              </span>
              <span>{t.menuTabVeg}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={menuType === 'nonveg'}
              className={`menu-type-btn ${menuType === 'nonveg' ? 'active' : ''}`}
              onClick={() => handleSelectMenuType('nonveg')}
            >
              <span className="menu-type-indicator nonveg" aria-hidden="true">
                <span className="menu-type-dot"></span>
              </span>
              <span>{t.menuTabNonveg}</span>
            </button>
          </div>
        </div>

        {/* =========================================================================
            GLOBAL DISH SEARCH BAR (Scoped to selected menu type)
           ========================================================================= */}
        <div className="menu-global-search-wrap reveal-up" style={{ transitionDelay: '0.08s' }}>
          <div className="menu-global-search-box">
            <Search className="menu-search-icon" size={18} />
            <input
              type="text"
              className="menu-global-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                menuType === 'nonveg'
                  ? language === 'ta'
                    ? 'அசைவ உணவு வகைகளைத் தேடுங்கள்...'
                    : 'Search non-vegetarian dishes...'
                  : t.menuSearchPlaceholder
              }
              aria-label={t.menuSearchAriaLabel}
            />
            {searchQuery && (
              <button
                type="button"
                className="menu-search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label={t.menuSearchClearAriaLabel}
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* =========================================================================
            STATE 1: GLOBAL SEARCH RESULTS VIEW (When visitor types a query)
           ========================================================================= */}
        {isSearching ? (
          <div className="menu-search-results-wrap reveal-up">
            <div className="menu-search-results-header">
              <div>
                <h3 className="search-results-title serif">
                  {t.menuSearchResultsTitlePrefix}
                  <span>&ldquo;{searchQuery}&rdquo;</span>
                  {t.menuSearchResultsTitleSuffix} (
                  {(globalMatchingDishes.length === 1
                    ? t.menuSearchResultsCountSingular
                    : t.menuSearchResultsCountPlural
                  ).replace('{count}', String(globalMatchingDishes.length))}
                  )
                </h3>
                <p className="search-results-sub">
                  {menuType === 'nonveg'
                    ? language === 'ta'
                      ? 'அசைவ உணவுப் பிரிவுகளில் உள்ள தேடல் முடிவுகள்'
                      : 'Items matching across non-vegetarian categories'
                    : t.menuSearchResultsSub}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline clear-all-search-btn"
                onClick={() => setSearchQuery('')}
              >
                <X size={14} />
                <span>{t.menuSearchClearBtn}</span>
              </button>
            </div>

            {globalMatchingDishes.length > 0 ? (
              <div className="category-dishes-grid search-grid">
                {globalMatchingDishes.map((dish) => {
                  const cat = getCategory(dish.categoryId)
                  const isNonVegDish = dish.isVeg === false || menuType === 'nonveg'
                  return (
                    <div key={dish.id} className="dish-card search-dish-card">
                      <div className="dish-card-main">
                        <div className="dish-indicator-wrap">
                          <span
                            className={isNonVegDish ? 'nonveg-badge' : 'veg-badge'}
                            title={isNonVegDish ? 'Non-Vegetarian' : 'Pure Vegetarian'}
                          >
                            <span className={isNonVegDish ? 'nonveg-badge-dot' : 'veg-badge-dot'}></span>
                          </span>
                        </div>
                        <div className="dish-content">
                          <div className="dish-header-row">
                            <h4 className="dish-name">
                              {language === 'ta' ? dish.nameTa : dish.nameEn}
                            </h4>
                            {cat && (
                              <button
                                type="button"
                                className="dish-category-badge"
                                onClick={() => handleSelectCategory(cat.id)}
                                title={
                                  language === 'ta'
                                    ? `${cat.nameTa} பிரிவுக்குச் செல்ல`
                                    : `View all ${cat.nameEn}`
                                }
                              >
                                {language === 'ta' ? cat.nameTa : cat.nameEn}
                                <ArrowRight size={11} />
                              </button>
                            )}
                          </div>
                          <div className="dish-sub">
                            {language === 'ta' ? dish.nameEn : dish.nameTa}
                          </div>
                          {(dish.descEn || dish.descTa) && (
                            <p className="dish-desc">
                              {language === 'ta'
                                ? dish.descTa || dish.descEn
                                : dish.descEn || dish.descTa}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="dish-search-empty">
                <div className="empty-search-icon-wrap">
                  <Search size={32} />
                </div>
                <h3>
                  {language === 'ta'
                    ? 'உணவுகள் எதுவும் கிடைக்கவில்லை'
                    : 'No Dishes Found'}
                </h3>
                <p>
                  {menuType === 'nonveg' && activeItems.length === 0
                    ? language === 'ta'
                      ? 'அசைவ உணவு வகைகள் விரைவில் புதுப்பிக்கப்படும். இப்பிரிவுகளில் உள்ள தலைப்புகளைப் பார்க்க தேடலை அழிக்கவும்.'
                      : 'Dishes for the non-vegetarian categories will be added soon. Clear search to browse the categories.'
                    : language === 'ta'
                    ? `"${searchQuery}" என்ற பெயரில் எந்த உணவும் எங்கள் மெனுவில் இல்லை. தோசை, பிரியாணி அல்லது அல்வா என தேடவும்.`
                    : `We couldn't find any dishes matching "${searchQuery}". Try searching for dosa, biryani, or halwa.`}
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-dark reset-search-btn"
                  onClick={() => setSearchQuery('')}
                >
                  {language === 'ta' ? 'அனைத்து பிரிவுகளுக்கும் திரும்பு' : 'Return to All Categories'}
                </button>
              </div>
            )}
          </div>
        ) : selectedCategoryId === null ? (
          /* =========================================================================
             STATE 2: CATEGORY OVERVIEW GRID (Initial state - NO dishes dumped)
             ========================================================================= */
          <div className="menu-overview-wrap">
            {/* Category Grid Hint */}
            <div className="menu-grid-intro reveal-up" style={{ transitionDelay: '0.1s' }}>
              <p className="menu-grid-hint">
                {menuType === 'nonveg'
                  ? language === 'ta'
                    ? 'அசைவ உணவு வகைகளைக் காண ஏதேனும் ஒரு பிரிவைத் தேர்ந்தெடுக்கவும்'
                    : 'Select any non-vegetarian category below to view its dishes'
                  : language === 'ta'
                  ? 'உணவு வகைகளைக் காண ஏதேனும் ஒரு பிரிவைத் தேர்ந்தெடுக்கவும்'
                  : 'Select any category below to view its authentic prospectus dishes'}
              </p>
            </div>

            {/* Categories Responsive Grid */}
            <div className="menu-categories-grid">
              {activeCategories.map((cat, idx) => {
                const IconComponent = resolveCategoryIcon(cat)
                const dishCount = activeItems.filter((m) => m.categoryId === cat.id).length

                return (
                  <MenuCategoryButton
                    key={cat.id}
                    cat={cat}
                    idx={idx}
                    dishCount={dishCount}
                    language={language}
                    IconComponent={IconComponent}
                    watermark={categoryWatermarkMap[cat.id] || '/images/menu-watermarks/sweets.svg'}
                    onSelect={handleSelectCategory}
                  />
                )
              })}
            </div>
          </div>
        ) : (
          /* =========================================================================
             STATE 3: SINGLE CATEGORY DISHES VIEW (Only selected category dishes)
             ========================================================================= */
          <div className="category-detail-wrap">
            {/* Top Navigation Bar: Prominent Back Button & Quick Switcher */}
            <div className="category-nav-bar">
              <button
                type="button"
                className="category-back-btn"
                onClick={handleBackToCategories}
              >
                <ArrowLeft size={16} />
                <span>{t.menuBackToCategories}</span>
              </button>

              {/* Quick switch category pills */}
              <div className="category-quick-pills">
                {activeCategories.map((cat) => {
                  const isActive = cat.id === selectedCategoryId
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`quick-pill ${isActive ? 'active' : ''}`}
                      onClick={() => handleSelectCategory(cat.id)}
                    >
                      {language === 'ta' ? cat.nameTa : cat.nameEn}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Selected Category Banner Card */}
            {selectedCategory && (
              <div className="selected-category-banner">
                {/* Subtle, elegant food-themed watermark in banner */}
                <div className="banner-watermark" aria-hidden="true">
                  <img
                    src={categoryWatermarkMap[selectedCategory.id] || '/images/menu-watermarks/sweets.svg'}
                    alt=""
                    className="banner-watermark-img"
                  />
                </div>

                <div className="banner-left">
                  <div className="banner-icon-bubble">
                    {React.createElement(
                      resolveCategoryIcon(selectedCategory),
                      { size: 26, className: 'banner-icon' }
                    )}
                  </div>
                  <div>
                    <div className="banner-meta">
                      {selectedCategory.badge && (
                        <span className="banner-badge">
                          {language === 'ta'
                            ? MENU_BADGE_TRANSLATIONS_TA[selectedCategory.badge] || selectedCategory.badge
                            : selectedCategory.badge}
                        </span>
                      )}
                      <span className="banner-count">
                        {language === 'ta'
                          ? `${categoryDishes.length} உணவு வகைகள்`
                          : menuType === 'nonveg'
                          ? `${categoryDishes.length} Dishes`
                          : `${categoryDishes.length} Authentic Dishes`}
                      </span>
                    </div>
                    <h3 className="banner-title serif">
                      {language === 'ta'
                        ? selectedCategory.nameTa
                        : selectedCategory.nameEn}
                    </h3>
                    <p className="banner-subtitle">
                      {language === 'ta'
                        ? selectedCategory.nameEn
                        : selectedCategory.nameTa}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Dishes Grid - Displaying ONLY this category's dishes (or clean empty state) */}
            {categoryDishes.length > 0 ? (
              <div className="category-dishes-grid">
                {categoryDishes.map((dish) => {
                  const isNonVegDish = dish.isVeg === false || menuType === 'nonveg'
                  return (
                    <div key={dish.id} className="dish-card">
                      <div className="dish-card-main">
                        <div className="dish-indicator-wrap">
                          <span
                            className={isNonVegDish ? 'nonveg-badge' : 'veg-badge'}
                            title={isNonVegDish ? 'Non-Vegetarian' : 'Pure Vegetarian'}
                          >
                            <span className={isNonVegDish ? 'nonveg-badge-dot' : 'veg-badge-dot'}></span>
                          </span>
                        </div>
                        <div className="dish-content">
                          <div className="dish-header-row">
                            <h4 className="dish-name">
                              {language === 'ta' ? dish.nameTa : dish.nameEn}
                            </h4>
                            {dish.badge && (
                              <span className="dish-tag">
                                {language === 'ta'
                                  ? MENU_BADGE_TRANSLATIONS_TA[dish.badge] || dish.badge
                                  : dish.badge}
                              </span>
                            )}
                          </div>
                          <div className="dish-sub">
                            {language === 'ta' ? dish.nameEn : dish.nameTa}
                          </div>
                          {(dish.descEn || dish.descTa) && (
                            <p className="dish-desc">
                              {language === 'ta'
                                ? dish.descTa || dish.descEn
                                : dish.descEn || dish.descTa}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="dish-search-empty menu-category-empty">
                <div className="empty-search-icon-wrap">
                  {selectedCategory
                    ? React.createElement(resolveCategoryIcon(selectedCategory), { size: 28 })
                    : <Utensils size={28} />}
                </div>
                <h3>
                  {language === 'ta'
                    ? 'உணவு வகைகள் விரைவில் சேர்க்கப்படும்'
                    : 'Dishes Coming Soon'}
                </h3>
                <p>
                  {language === 'ta'
                    ? 'இப்பிரிவுக்கான உணவு வகைகள் இன்னும் சேர்க்கப்படவில்லை. விரைவில் எங்கள் சமையல் பட்டியலில் புதுப்பிக்கப்படும்.'
                    : 'No dishes have been added to this category yet. Items added in our menu catalog will appear here.'}
                </p>
              </div>
            )}

            {/* Bottom Navigation: Back to Categories & Prev/Next */}
            <div className="category-bottom-nav">
              <button
                type="button"
                className="category-back-btn secondary"
                onClick={handleBackToCategories}
              >
                <ArrowLeft size={16} />
                <span>{t.menuBackToCategories}</span>
              </button>

              <div className="prev-next-links">
                {prevCategory && (
                  <button
                    type="button"
                    className="prev-cat-btn"
                    onClick={() => handleSelectCategory(prevCategory.id)}
                  >
                    <ArrowLeft size={14} />
                    <span>{language === 'ta' ? prevCategory.nameTa : prevCategory.nameEn}</span>
                  </button>
                )}
                {nextCategory && (
                  <button
                    type="button"
                    className="next-cat-btn"
                    onClick={() => handleSelectCategory(nextCategory.id)}
                  >
                    <span>{language === 'ta' ? nextCategory.nameTa : nextCategory.nameEn}</span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Prospectus Note */}
        <p className="menu-note">{t.menuNote}</p>
      </div>
    </section>
  )
}
