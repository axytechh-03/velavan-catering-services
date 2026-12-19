import { NextResponse } from 'next/server'
import { verifyAdminAuth, isValidAdminRequestOrigin } from '@/lib/admin-auth'
import {
  getMenuDataAsync,
  saveMenuItemAsync,
  deleteMenuItemAsync,
  saveMenuCategoryAsync,
  logActivityAsync,
} from '@/lib/cms-store'

export const dynamic = 'force-dynamic'

function buildUniqueCategoryId(
  nameEn: string,
  menuType: 'veg' | 'nonveg',
  existingIds: Set<string>
): string {
  const slug =
    nameEn
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'category'

  const baseId = menuType === 'nonveg' ? `nv-${slug}` : `veg-${slug}`
  if (!existingIds.has(baseId)) return baseId

  let suffix = 2
  while (existingIds.has(`${baseId}-${suffix}`)) {
    suffix += 1
  }
  return `${baseId}-${suffix}`
}

export async function GET() {
  if (!(await verifyAdminAuth())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const data = await getMenuDataAsync()
    return NextResponse.json({ success: true, ...data })
  } catch (err: any) {
    console.error('[Admin Menu GET Error]:', err?.message || err)
    return NextResponse.json({ success: false, error: 'Failed to fetch menu data.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  if (!isValidAdminRequestOrigin(request)) {
    return NextResponse.json(
      { success: false, error: 'Forbidden: Invalid request origin.' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  if (!(await verifyAdminAuth())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { type, ...itemData } = body

    if (type === 'category') {
      const menuType: 'veg' | 'nonveg' =
        itemData.menuType === 'nonveg' ? 'nonveg' : 'veg'
      const nameEn = String(itemData.nameEn || '').trim()
      const nameTa = String(itemData.nameTa || '').trim()

      if (!nameEn || !nameTa) {
        return NextResponse.json(
          { success: false, error: 'Both English and Tamil category names are required.' },
          { status: 400 }
        )
      }

      const menuData = await getMenuDataAsync()
      const sameTypeCategories = menuData.categories.filter((c) => {
        const cType = c.menuType === 'nonveg' || c.id.startsWith('nv-') ? 'nonveg' : 'veg'
        return cType === menuType
      })

      const duplicate = sameTypeCategories.find(
        (c) =>
          c.nameEn.trim().toLowerCase() === nameEn.toLowerCase() ||
          (nameTa.length > 0 && c.nameTa.trim() === nameTa)
      )
      if (duplicate) {
        return NextResponse.json(
          {
            success: false,
            error: `A ${
              menuType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'
            } category with this name ("${duplicate.nameEn}") already exists.`,
          },
          { status: 409 }
        )
      }

      const existingIds = new Set(menuData.categories.map((c) => c.id))
      const requestedId = String(itemData.id || '').trim()
      const idMatchesType =
        requestedId.length > 0 &&
        (menuType === 'nonveg' ? requestedId.startsWith('nv-') : !requestedId.startsWith('nv-'))
      const categoryId =
        idMatchesType && !existingIds.has(requestedId)
          ? requestedId
          : buildUniqueCategoryId(nameEn, menuType, existingIds)

      const maxTypeOrder = sameTypeCategories.reduce(
        (max, c) => Math.max(max, Number(c.order) || 0),
        menuType === 'nonveg' ? 14 : 0
      )
      const parsedOrder =
        itemData.order !== undefined &&
        itemData.order !== null &&
        String(itemData.order).trim() !== ''
          ? Number(itemData.order)
          : maxTypeOrder + 1

      if (!Number.isFinite(parsedOrder) || parsedOrder < 0) {
        return NextResponse.json(
          { success: false, error: 'Display order must be a valid positive number.' },
          { status: 400 }
        )
      }

      const saved = await saveMenuCategoryAsync({
        id: categoryId,
        nameEn,
        nameTa,
        iconName: itemData.iconName || (menuType === 'nonveg' ? 'ChefHat' : 'Utensils'),
        badge: itemData.badge ? String(itemData.badge).trim() : undefined,
        menuType,
        active: itemData.active !== false,
        order: Math.round(parsedOrder),
      })
      await logActivityAsync(
        'category_added',
        `New ${menuType === 'nonveg' ? 'Non-Vegetarian' : 'Vegetarian'} menu category "${saved.nameEn}" added`
      )
      return NextResponse.json({ success: true, category: saved })
    }

    const menuData = await getMenuDataAsync()
    const targetCategory = menuData.categories.find((c) => c.id === itemData.categoryId)
    if (!targetCategory) {
      return NextResponse.json(
        { success: false, error: 'Please select a valid target category.' },
        { status: 400 }
      )
    }

    const categoryIsNonVeg =
      targetCategory.menuType === 'nonveg' || targetCategory.id.startsWith('nv-')
    const expectedIsVeg = !categoryIsNonVeg
    if (itemData.isVeg !== undefined && Boolean(itemData.isVeg) !== expectedIsVeg) {
      return NextResponse.json(
        {
          success: false,
          error: `Dish menu type (${itemData.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}) does not match category "${targetCategory.nameEn}".`,
        },
        { status: 400 }
      )
    }

    const saved = await saveMenuItemAsync({ ...itemData, isVeg: expectedIsVeg })
    await logActivityAsync('dish_added', `New menu dish "${saved.nameEn}" added`)
    return NextResponse.json({ success: true, item: saved })
  } catch (err: any) {
    console.error('[Admin Menu POST Error]:', err?.message || err)
    return NextResponse.json({ success: false, error: 'Failed to create menu item.' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  if (!isValidAdminRequestOrigin(request)) {
    return NextResponse.json(
      { success: false, error: 'Forbidden: Invalid request origin.' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  if (!(await verifyAdminAuth())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { type, ...itemData } = body

    if (type === 'category') {
      const saved = await saveMenuCategoryAsync(itemData)
      await logActivityAsync('category_updated', `Menu category "${saved.nameEn}" updated`)
      return NextResponse.json({ success: true, category: saved })
    }

    const menuData = await getMenuDataAsync()
    const targetCategory = menuData.categories.find((c) => c.id === itemData.categoryId)
    if (!targetCategory) {
      return NextResponse.json(
        { success: false, error: 'Please select a valid target category.' },
        { status: 400 }
      )
    }

    const categoryIsNonVeg =
      targetCategory.menuType === 'nonveg' || targetCategory.id.startsWith('nv-')
    const expectedIsVeg = !categoryIsNonVeg
    if (itemData.isVeg !== undefined && Boolean(itemData.isVeg) !== expectedIsVeg) {
      return NextResponse.json(
        {
          success: false,
          error: `Dish menu type (${itemData.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}) does not match category "${targetCategory.nameEn}".`,
        },
        { status: 400 }
      )
    }

    const saved = await saveMenuItemAsync({ ...itemData, isVeg: expectedIsVeg })
    await logActivityAsync('dish_updated', `Menu dish "${saved.nameEn}" updated`)
    return NextResponse.json({ success: true, item: saved })
  } catch (err: any) {
    console.error('[Admin Menu PUT Error]:', err?.message || err)
    return NextResponse.json({ success: false, error: 'Failed to update menu item.' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  if (!isValidAdminRequestOrigin(request)) {
    return NextResponse.json(
      { success: false, error: 'Forbidden: Invalid request origin.' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  if (!(await verifyAdminAuth())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing ID' }, { status: 400 })
    }

    const ok = await deleteMenuItemAsync(id)
    if (ok) {
      await logActivityAsync('dish_deleted', `Menu dish #${id} deleted`)
    }
    return NextResponse.json({ success: ok })
  } catch (err: any) {
    console.error('[Admin Menu DELETE Error]:', err?.message || err)
    return NextResponse.json({ success: false, error: 'Failed to delete menu item.' }, { status: 500 })
  }
}
