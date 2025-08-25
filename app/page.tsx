"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth-context"
import LoginForm from "@/components/login-form"
import UserManagementModule from "@/components/user-management-module"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import InventoryModule from "@/components/inventory-module"
import PricingQuotationModule from "@/components/pricing-quotation-module"
import SalesBillingModule from "@/components/sales-billing-module"
import PurchasesModule from "@/components/purchases-module"
import AccountsReceivableModule from "@/components/accounts-receivable-module"
import {
  Package,
  ShoppingCart,
  FileText,
  Users,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Menu,
  X,
  Home,
  Settings,
  BarChart3,
  CreditCard,
  Truck,
  LogOut,
} from "lucide-react"

const modules = [
  { id: "dashboard", name: "Dashboard", icon: Home, color: "bg-primary" },
  { id: "inventory", name: "Inventario", icon: Package, color: "bg-chart-1" },
  { id: "pricing", name: "Precios y Cotización", icon: DollarSign, color: "bg-chart-2" },
  { id: "sales", name: "Ventas y Facturación", icon: ShoppingCart, color: "bg-chart-3" },
  { id: "purchases", name: "Compras", icon: Truck, color: "bg-chart-4" },
  { id: "accounts", name: "Cuentas por Cobrar", icon: CreditCard, color: "bg-chart-5" },
  { id: "users", name: "Usuarios", icon: Users, color: "bg-secondary" },
  { id: "reports", name: "Reportes", icon: BarChart3, color: "bg-accent" },
]

const dashboardStats = [
  { title: "Ventas del Día", value: "Bs. 2,450,000", change: "+12%", icon: DollarSign, color: "text-chart-2" },
  { title: "Productos en Stock", value: "1,247", change: "-3%", icon: Package, color: "text-chart-1" },
  { title: "Facturas Pendientes", value: "23", change: "+5%", icon: FileText, color: "text-chart-3" },
  { title: "Clientes Activos", value: "156", change: "+8%", icon: Users, color: "text-chart-4" },
]

const lowStockItems = [
  { name: "Papel Bond A4", stock: 5, minimum: 20, category: "Papel" },
  { name: "Bolígrafos Azules", stock: 12, minimum: 50, category: "Escritura" },
  { name: "Carpetas Manila", stock: 8, minimum: 25, category: "Archivo" },
]

const recentSales = [
  { id: "F-001234", client: "Empresa ABC", amount: "Bs. 125,000", date: "2024-01-15", status: "Pagada" },
  { id: "F-001235", client: "Colegio XYZ", amount: "Bs. 89,500", date: "2024-01-15", status: "Pendiente" },
  { id: "F-001236", client: "Oficina 123", amount: "Bs. 67,800", date: "2024-01-14", status: "Pagada" },
]

function DashboardContent() {
  const { user, logout, isLoading } = useAuth()
  const [activeModule, setActiveModule] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Package className="h-12 w-12 mx-auto mb-4 text-primary animate-pulse" />
          <p className="font-manrope text-muted-foreground">Cargando sistema...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm />
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-16"} transition-all duration-300 bg-sidebar border-r border-sidebar-border flex flex-col`}
      >
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <h1 className="font-geist font-semibold text-lg text-sidebar-foreground">Papelería Sistema</h1>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-sidebar-foreground hover:bg-sidebar-accent"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <nav className="flex-1 p-2">
          {modules.map((module) => {
            const Icon = module.icon
            if (module.id === "users" && user.role !== "admin") {
              return null
            }
            return (
              <Button
                key={module.id}
                variant={activeModule === module.id ? "default" : "ghost"}
                className={`w-full justify-start mb-1 ${
                  activeModule === module.id
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
                onClick={() => setActiveModule(module.id)}
              >
                <Icon className="h-4 w-4" />
                {sidebarOpen && <span className="ml-2 font-manrope">{module.name}</span>}
              </Button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-2">
          {sidebarOpen && (
            <div className="mb-2">
              <p className="text-xs text-sidebar-foreground/70 font-manrope">Sesión activa</p>
              <p className="text-sm font-geist font-medium text-sidebar-foreground">{user.fullName}</p>
              <Badge variant="outline" className="text-xs font-manrope mt-1">
                {user.role === "admin" ? "Administrador" : user.role === "supervisor" ? "Supervisor" : "Vendedor"}
              </Badge>
            </div>
          )}
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
            {sidebarOpen && <span className="ml-2 font-manrope">Cerrar Sesión</span>}
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
            <Settings className="h-4 w-4" />
            {sidebarOpen && <span className="ml-2 font-manrope">Configuración</span>}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-geist font-semibold text-card-foreground">
                {modules.find((m) => m.id === activeModule)?.name || "Dashboard"}
              </h2>
              <p className="text-muted-foreground font-manrope">Sistema integral de gestión para papelería</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-manrope text-muted-foreground">Tasa del día</p>
                <p className="font-geist font-semibold">1 USD = 36.50 Bs</p>
              </div>
              <Badge variant="secondary" className="font-manrope">
                {user.fullName}
              </Badge>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">
          {activeModule === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <Card key={index}>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-manrope font-medium text-muted-foreground">
                          {stat.title}
                        </CardTitle>
                        <Icon className={`h-4 w-4 ${stat.color}`} />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-geist font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground font-manrope">
                          <span className={stat.change.startsWith("+") ? "text-chart-2" : "text-destructive"}>
                            {stat.change}
                          </span>{" "}
                          desde ayer
                        </p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-geist">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      Stock Bajo
                    </CardTitle>
                    <CardDescription className="font-manrope">Productos que requieren reabastecimiento</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {lowStockItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="font-geist font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground font-manrope">{item.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-geist">
                              <span className="text-destructive font-semibold">{item.stock}</span>
                              {" / "}
                              {item.minimum}
                            </p>
                            <Badge variant="destructive" className="text-xs font-manrope">
                              Crítico
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-geist">
                      <TrendingUp className="h-5 w-5 text-chart-2" />
                      Ventas Recientes
                    </CardTitle>
                    <CardDescription className="font-manrope">Últimas transacciones registradas</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentSales.map((sale, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="font-geist font-medium">{sale.id}</p>
                            <p className="text-sm text-muted-foreground font-manrope">{sale.client}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-geist font-semibold">{sale.amount}</p>
                            <Badge
                              variant={sale.status === "Pagada" ? "default" : "secondary"}
                              className="text-xs font-manrope"
                            >
                              {sale.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeModule === "inventory" && <InventoryModule />}

          {activeModule === "pricing" && <PricingQuotationModule />}

          {activeModule === "sales" && <SalesBillingModule />}

          {activeModule === "purchases" && <PurchasesModule />}

          {activeModule === "accounts" && <AccountsReceivableModule />}

          {activeModule === "users" && user.role === "admin" && <UserManagementModule />}

          {activeModule !== "dashboard" &&
            activeModule !== "inventory" &&
            activeModule !== "pricing" &&
            activeModule !== "sales" &&
            activeModule !== "purchases" &&
            activeModule !== "accounts" &&
            activeModule !== "users" && (
              <Card>
                <CardHeader>
                  <CardTitle className="font-geist">{modules.find((m) => m.id === activeModule)?.name}</CardTitle>
                  <CardDescription className="font-manrope">
                    Este módulo está en desarrollo. Próximamente estará disponible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center h-64 text-muted-foreground">
                    <div className="text-center">
                      <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p className="font-manrope">Módulo en construcción</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
        </main>
      </div>
    </div>
  )
}

export default function Dashboard() {
  try {
    return <DashboardContent />
  } catch (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Package className="h-12 w-12 mx-auto mb-4 text-destructive" />
          <p className="font-manrope text-muted-foreground mb-4">Error al cargar el sistema de autenticación</p>
          <Button onClick={() => window.location.reload()}>Recargar página</Button>
        </div>
      </div>
    )
  }
}
