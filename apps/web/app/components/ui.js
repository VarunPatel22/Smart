"use client";

import { motion } from "framer-motion";

export function Button({ className = "", variant = "primary", children, isLoading = false, ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed gap-2";
  
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 shadow-md hover:shadow-lg",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
    success: "bg-green-600 text-white hover:bg-green-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100 border border-slate-200",
    outline: "bg-white border border-slate-300 text-slate-900 hover:bg-slate-50"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${variants[variant]} ${className}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading && <span className="animate-spin">⚙️</span>}
      {children}
    </motion.button>
  );
}

export function Input({ className = "", icon: Icon, error, ...props }) {
  return (
    <div className="w-full">
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        )}
        <input
          className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition ${
            Icon ? "pl-10" : ""
          } ${
            error
              ? "border-red-500 focus:ring-2 focus:ring-red-200"
              : "border-slate-200 focus:ring-2 focus:ring-slate-200"
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export function Card({ title, description, right, children, className = "", hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition ${className}`}
    >
      {(title || right) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title && <div className="text-base font-bold text-slate-900">{title}</div>}
            {description && <div className="text-xs text-slate-500 mt-1">{description}</div>}
          </div>
          {right}
        </div>
      )}
      {children}
    </motion.div>
  );
}

export function StatCard({ icon: Icon, label, value, trend, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
    red: "bg-red-100 text-red-600",
    pink: "bg-pink-100 text-pink-600"
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      className={`rounded-2xl p-6 shadow-sm border-0 bg-gradient-to-br ${
        color === "blue"
          ? "from-blue-50 to-blue-100"
          : color === "green"
          ? "from-green-50 to-green-100"
          : color === "purple"
          ? "from-purple-50 to-purple-100"
          : color === "orange"
          ? "from-orange-50 to-orange-100"
          : color === "red"
          ? "from-red-50 to-red-100"
          : "from-pink-50 to-pink-100"
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-600 uppercase tracking-wide">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          {trend && <p className="mt-1 text-xs text-slate-500">{trend}</p>}
        </div>
        <div className={`rounded-lg p-3 ${colors[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </motion.div>
  );
}

export function Table({ columns = [], rows = [], emptyText = "No data" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-slate-200"
    >
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-6 py-4 font-semibold text-xs uppercase tracking-wide">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="px-6 py-8 text-center text-slate-500" colSpan={columns.length}>
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((r, idx) => (
              <motion.tr
                key={idx}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="border-t border-slate-200 hover:bg-slate-50 transition"
              >
                {columns.map((c) => (
                  <td key={c.key} className="px-6 py-4 text-slate-700">
                    {c.render ? c.render(r) : r[c.key]}
                  </td>
                ))}
              </motion.tr>
            ))
          )}
        </tbody>
      </table>
    </motion.div>
  );
}

export function Badge({ children, variant = "default", icon: Icon }) {
  const variants = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-orange-100 text-orange-700",
    danger: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-700"
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${variants[variant]}`}>
      {Icon && <Icon size={14} />}
      {children}
    </span>
  );
}

export function Modal({ isOpen, title, children, onClose, actions }) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 transition"
          >
            ✕
          </button>
        </div>
        <div className="mb-6">{children}</div>
        {actions && (
          <div className="flex gap-2 justify-end">
            {actions.map((action, idx) => (
              <Button key={idx} variant={action.variant} onClick={action.onClick}>
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function ExpandableCard({ title, subtitle, icon: Icon, children, defaultOpen = false, color = "blue" }) {
  const [isOpen, setIsOpen] = motion.useState(defaultOpen);

  const colorClasses = {
    blue: "from-blue-50 to-blue-100 text-blue-600",
    green: "from-green-50 to-green-100 text-green-600",
    purple: "from-purple-50 to-purple-100 text-purple-600",
    orange: "from-orange-50 to-orange-100 text-orange-600"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full p-4 flex items-start justify-between hover:bg-slate-50 transition bg-gradient-to-r ${colorClasses[color]}`}
      >
        <div className="flex items-start gap-3 text-left">
          {Icon && <Icon size={24} className="mt-1 flex-shrink-0" />}
          <div>
            <h3 className="font-bold text-slate-900">{title}</h3>
            {subtitle && <p className="text-xs text-slate-600 mt-1">{subtitle}</p>}
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▼
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="p-4 border-t border-slate-200 bg-slate-50">{children}</div>
      </motion.div>
    </motion.div>
  );
}

export function InfrastructureCard({ name, building, hod, rooms, students, icon: Icon, onEdit, onDelete }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className="border border-slate-200 rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {Icon && <div className="p-2 bg-blue-100 rounded-lg text-blue-600">{Icon}</div>}
          <h3 className="font-bold text-slate-900">{name}</h3>
        </div>
        <div className="flex gap-1">
          {onEdit && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onEdit}
              className="p-2 hover:bg-slate-100 rounded-lg transition"
            >
              ✏️
            </motion.button>
          )}
          {onDelete && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onDelete}
              className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition"
            >
              🗑️
            </motion.button>
          )}
        </div>
      </div>
      {building && <p className="text-xs text-slate-600">📍 {building}</p>}
      {hod && <p className="text-xs text-blue-600 font-medium">👤 HOD: {hod}</p>}
      {rooms !== undefined && <p className="text-xs text-slate-600 mt-1">🚪 {rooms} rooms</p>}
      {students !== undefined && <p className="text-xs text-slate-600 mt-1">👥 {students} students</p>}
    </motion.div>
  );
}

export function Tabs({ tabs, defaultTab = 0, onChange }) {
  const [active, setActive] = motion.useState(defaultTab);

  const handleChange = (idx) => {
    setActive(idx);
    onChange?.(idx);
  };

  return (
    <div>
      <div className="flex gap-2 border-b border-slate-200 overflow-x-auto">
        {tabs.map((tab, idx) => (
          <motion.button
            key={idx}
            onClick={() => handleChange(idx)}
            whileHover={{ backgroundColor: "rgba(100, 116, 139, 0.05)" }}
            className={`px-4 py-3 font-medium text-sm whitespace-nowrap transition relative ${
              active === idx ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab.label}
            {active === idx && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900"
              />
            )}
          </motion.button>
        ))}
      </div>
      <div className="mt-4">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {tabs[active]?.content}
        </motion.div>
      </div>
    </div>
  );
}