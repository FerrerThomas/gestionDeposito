"use client"

import { useState, useEffect } from "react"
import { DEMO_PRODUCTS, DEMO_SECTORS } from "../data/demoData"

interface Product {
  _id?: string
  codigo: string
  name: string
  sector_id: string
  quantity: number
  format: string
  type: string
  min_stock: number
  monthly_demand: number
  total_demand: number
  created_at?: string
  updated_at?: string
}

interface Sector {
  _id?: string
  id: string
  name: string
  color: string
  x: number
  y: number
  width: number
  height: number
}

export function useWarehouseMongoDB() {
  const [sectors, setSectors] = useState<Sector[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // Modo demo: si la base no responde, se usan datos de muestra y los cambios quedan solo en memoria
  const [isDemoMode, setIsDemoMode] = useState(false)

  const enterDemoMode = () => {
    setSectors(DEMO_SECTORS)
    setProducts(DEMO_PRODUCTS)
    setError(null)
    setIsDemoMode(true)
  }

  // Cargar sectores
  const loadSectors = async () => {
    const response = await fetch("/api/sectors")
    if (!response.ok) throw new Error("Error loading sectors")

    const data = await response.json()
    setSectors(data.sectors)
  }

  // Cargar productos
  const loadProducts = async () => {
    const response = await fetch("/api/products")
    if (!response.ok) throw new Error("Error loading products")

    const data = await response.json()
    setProducts(data.products)
  }

  // Refrescar todos los datos
  const refreshData = async () => {
    if (isDemoMode) return
    setIsLoading(true)
    try {
      await Promise.all([loadSectors(), loadProducts()])
    } catch (err) {
      console.warn("La base de datos no responde, se pasa a modo demo:", err)
      enterDemoMode()
    } finally {
      setIsLoading(false)
    }
  }

  // Cargar datos iniciales
  useEffect(() => {
    refreshData()
  }, [])

  // Buscar productos
  const searchProducts = async (query: string): Promise<Product[]> => {
    if (isDemoMode) {
      const q = query.toLowerCase()
      return products.filter((p) => p.name.toLowerCase().includes(q) || p.codigo.toLowerCase().includes(q))
    }
    try {
      const response = await fetch(`/api/products?search=${encodeURIComponent(query)}`)
      if (!response.ok) throw new Error("Error searching products")

      const data = await response.json()
      return data.products
    } catch (err) {
      console.error("Error searching products:", err)
      return []
    }
  }

  // Obtener productos por sector
  const getProductsBySector = (sectorId: string): Product[] => {
    return products.filter((product) => product.sector_id === sectorId)
  }

  // Obtener productos con stock bajo
  const getLowStockProducts = (): Product[] => {
    return products.filter((product) => product.quantity < product.min_stock)
  }

  // Calcular déficit de stock
  const getStockDeficit = (product: Product): number => {
    return Math.max(0, product.min_stock - product.quantity)
  }

  // Actualizar producto
  const updateProduct = async (updatedProduct: Product) => {
    if (isDemoMode) {
      setProducts((prev) => prev.map((product) => (product.codigo === updatedProduct.codigo ? updatedProduct : product)))
      return
    }
    try {
      console.log("Actualizando producto:", updatedProduct.codigo)

      // 🔧 ARREGLO: Crear objeto limpio sin _id para la API
      const productForAPI = {
        codigo: updatedProduct.codigo,
        name: updatedProduct.name,
        sector_id: updatedProduct.sector_id,
        quantity: updatedProduct.quantity,
        format: updatedProduct.format,
        type: updatedProduct.type,
        min_stock: updatedProduct.min_stock,
        monthly_demand: updatedProduct.monthly_demand,
        total_demand: updatedProduct.total_demand,
      }

      console.log("Datos enviados a la API:", productForAPI)

      const response = await fetch(`/api/products/${updatedProduct.codigo}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productForAPI),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Error updating product")
      }

      const data = await response.json()
      console.log("Producto actualizado exitosamente:", data.product)

      // Actualizar estado local
      setProducts((prev) => prev.map((product) => (product.codigo === updatedProduct.codigo ? data.product : product)))
    } catch (err) {
      console.error("Error updating product:", err)
      setError(err instanceof Error ? err.message : "Error actualizando producto")
      throw err // Re-lanzar el error para que el componente pueda manejarlo
    }
  }

  // Agregar producto
  const addProduct = async (newProduct: Omit<Product, "_id" | "created_at" | "updated_at">) => {
    if (isDemoMode) {
      setProducts((prev) => [...prev, newProduct])
      return
    }
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Error adding product")
      }

      const data = await response.json()

      // Actualizar estado local
      setProducts((prev) => [...prev, data.product])
    } catch (err) {
      console.error("Error adding product:", err)
      setError(err instanceof Error ? err.message : "Error agregando producto")
    }
  }

  // Importar productos desde CSV (método legacy)
  const importProductsFromCSV = async () => {
    try {
      setIsLoading(true)
      const csvUrl =
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gu%C3%ADa%20produccion-inyD1sGm4whTha5pmG6ctlenvQGMBS.csv"

      const response = await fetch("/api/products/import-csv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ csvUrl }),
      })

      if (!response.ok) throw new Error("Error importing CSV")

      const data = await response.json()
      console.log("Import result:", data.message)

      // Recargar productos
      await loadProducts()
    } catch (err) {
      console.error("Error importing CSV:", err)
      setError("Error importando datos del CSV")
    } finally {
      setIsLoading(false)
    }
  }

  return {
    sectors,
    products,
    isLoading,
    error,
    isDemoMode,
    searchProducts,
    getProductsBySector,
    getLowStockProducts,
    getStockDeficit,
    updateProduct,
    addProduct,
    importProductsFromCSV,
    refreshData,
  }
}
