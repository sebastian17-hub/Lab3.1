export const users = [
  {
    id: "u1",
    full_name: "Ana García",
    role: "sales_rep",
    avatar_url: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    quota_amount: 50000,
    status: "active"
  },
  {
    id: "u2",
    full_name: "Marvin McKinney",
    role: "sales_manager",
    avatar_url: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    quota_amount: 80000,
    status: "active"
  }
];

export const stages = [
  { id: "s1", name: "Prospect", display_order: 1, win_probability: 10 },
  { id: "s2", name: "Lead", display_order: 2, win_probability: 30 },
  { id: "s3", name: "Negotiation", display_order: 3, win_probability: 60 },
  { id: "s4", name: "Closed Won", display_order: 4, win_probability: 100 },
  { id: "s5", name: "Closed Lost", display_order: 5, win_probability: 0 }
];

export const customers = [
  { id: "c1", company_name: "TechSolutions SL", industry: "Software", contact_person: "Carlos Ruiz" },
  { id: "c2", company_name: "Acme Corp", industry: "Manufacturing", contact_person: "Ana Lopez" },
  { id: "c3", company_name: "Global Finance", industry: "Finance", contact_person: "Juan Perez" },
  { id: "c4", company_name: "HealthPlus", industry: "Healthcare", contact_person: "Maria Gomez" },
  { id: "c5", company_name: "Retail Giants", industry: "Retail", contact_person: "Pedro Sanchez" }
];

export const deals = [
  { id: "d1", title: "Licencia Enterprise 2024", customer_id: "c1", owner_id: "u1", stage_id: "s4", amount: 25000.00, currency: "EUR", status: "won", created_at: "2023-10-01T10:00:00Z", closed_at: "2023-10-15T14:30:00Z" },
  { id: "d2", title: "Renovación Anual", customer_id: "c2", owner_id: "u1", stage_id: "s3", amount: 12000.00, currency: "EUR", status: "open", created_at: "2023-11-01T09:00:00Z", expected_close_date: "2023-11-30" },
  { id: "d3", title: "Implementación CRM", customer_id: "c3", owner_id: "u2", stage_id: "s4", amount: 35000.00, currency: "EUR", status: "won", created_at: "2023-09-15T10:00:00Z", closed_at: "2023-10-05T14:30:00Z" },
  { id: "d4", title: "Consultoría IT", customer_id: "c4", owner_id: "u2", stage_id: "s5", amount: 8000.00, currency: "EUR", status: "lost", created_at: "2023-10-20T10:00:00Z", closed_at: "2023-11-05T14:30:00Z", loss_reason: "competencia" },
  { id: "d5", title: "Expansión Servidores", customer_id: "c1", owner_id: "u1", stage_id: "s1", amount: 15000.00, currency: "EUR", status: "open", created_at: "2023-12-01T10:00:00Z", expected_close_date: "2024-01-15" },
  { id: "d6", title: "Soporte Premium", customer_id: "c5", owner_id: "u1", stage_id: "s2", amount: 5000.00, currency: "EUR", status: "open", created_at: "2023-12-10T10:00:00Z", expected_close_date: "2024-01-30" },
  { id: "d7", title: "Auditoría de Seguridad", customer_id: "c3", owner_id: "u2", stage_id: "s4", amount: 18000.00, currency: "EUR", status: "won", created_at: "2023-08-01T10:00:00Z", closed_at: "2023-08-20T14:30:00Z" },
  { id: "d8", title: "Migración a Cloud", customer_id: "c2", owner_id: "u1", stage_id: "s3", amount: 42000.00, currency: "EUR", status: "open", created_at: "2023-11-15T10:00:00Z", expected_close_date: "2023-12-20" },
  { id: "d9", title: "Desarrollo App Móvil", customer_id: "c4", owner_id: "u2", stage_id: "s1", amount: 28000.00, currency: "EUR", status: "open", created_at: "2023-12-05T10:00:00Z", expected_close_date: "2024-02-15" },
  { id: "d10", title: "Mantenimiento 2024", customer_id: "c5", owner_id: "u1", stage_id: "s4", amount: 9500.00, currency: "EUR", status: "won", created_at: "2023-07-10T10:00:00Z", closed_at: "2023-07-25T14:30:00Z" },
  { id: "d11", title: "Upgrade Licencias", customer_id: "c1", owner_id: "u2", stage_id: "s2", amount: 6000.00, currency: "EUR", status: "open", created_at: "2023-12-12T10:00:00Z", expected_close_date: "2024-01-10" },
  { id: "d12", title: "Capacitación Equipo", customer_id: "c3", owner_id: "u1", stage_id: "s5", amount: 4500.00, currency: "EUR", status: "lost", created_at: "2023-09-01T10:00:00Z", closed_at: "2023-09-15T14:30:00Z", loss_reason: "precio" },
  { id: "d13", title: "Infraestructura Red", customer_id: "c2", owner_id: "u2", stage_id: "s4", amount: 55000.00, currency: "EUR", status: "won", created_at: "2023-06-01T10:00:00Z", closed_at: "2023-06-30T14:30:00Z" },
  { id: "d14", title: "Integración API", customer_id: "c4", owner_id: "u1", stage_id: "s3", amount: 11000.00, currency: "EUR", status: "open", created_at: "2023-11-20T10:00:00Z", expected_close_date: "2023-12-28" },
  { id: "d15", title: "Servicio Backup", customer_id: "c5", owner_id: "u2", stage_id: "s4", amount: 3500.00, currency: "EUR", status: "won", created_at: "2023-10-05T10:00:00Z", closed_at: "2023-10-12T14:30:00Z" },
  { id: "d16", title: "Análisis de Datos", customer_id: "c1", owner_id: "u1", stage_id: "s1", amount: 14000.00, currency: "EUR", status: "open", created_at: "2023-12-15T10:00:00Z", expected_close_date: "2024-02-01" },
  { id: "d17", title: "Consultoría Estratégica", customer_id: "c3", owner_id: "u2", stage_id: "s2", amount: 22000.00, currency: "EUR", status: "open", created_at: "2023-11-25T10:00:00Z", expected_close_date: "2024-01-20" },
  { id: "d18", title: "Licencias Office", customer_id: "c2", owner_id: "u1", stage_id: "s4", amount: 7500.00, currency: "EUR", status: "won", created_at: "2023-08-15T10:00:00Z", closed_at: "2023-08-25T14:30:00Z" },
  { id: "d19", title: "Diseño Web", customer_id: "c4", owner_id: "u2", stage_id: "s5", amount: 13000.00, currency: "EUR", status: "lost", created_at: "2023-07-01T10:00:00Z", closed_at: "2023-07-20T14:30:00Z", loss_reason: "competencia" },
  { id: "d20", title: "Optimización SEO", customer_id: "c5", owner_id: "u1", stage_id: "s3", amount: 6500.00, currency: "EUR", status: "open", created_at: "2023-12-08T10:00:00Z", expected_close_date: "2024-01-15" },
  { id: "d21", title: "Sistema ERP", customer_id: "c1", owner_id: "u2", stage_id: "s1", amount: 85000.00, currency: "EUR", status: "open", created_at: "2023-12-18T10:00:00Z", expected_close_date: "2024-03-30" },
  { id: "d22", title: "Servicios Cloud AWS", customer_id: "c3", owner_id: "u1", stage_id: "s4", amount: 32000.00, currency: "EUR", status: "won", created_at: "2023-09-10T10:00:00Z", closed_at: "2023-09-28T14:30:00Z" }
];
