"use client";

import { useState } from "react";
import { Loader2, Save, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import {
  SETTING_GROUPS,
  SETTING_DEFINITIONS,
  type SettingDefinition,
} from "@/config/settings";
import type { SettingGroup } from "@/types";

interface SettingsFormProps {
  initialSettings: Record<string, string>;
}

export default function SettingsForm({ initialSettings }: SettingsFormProps) {
  const [activeGroup, setActiveGroup] = useState<SettingGroup>("general");
  const [values, setValues] = useState<Record<string, string>>(initialSettings);
  const [saving, setSaving] = useState(false);

  function handleChange(key: string, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || "Lưu thất bại");
      toast.success("Đã lưu cài đặt");
    } catch (e: any) {
      toast.error(e.message || "Có lỗi xảy ra");
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    if (!confirm("Đặt lại tất cả về giá trị mặc định? Hành động không thể hoàn tác.")) return;
    // Fetch defaults from the definitions
    const defaults: Record<string, string> = {};
    for (const def of SETTING_DEFINITIONS) {
      defaults[def.key] = def.defaultValue ?? "";
    }
    setValues(defaults);
    toast.info("Đã đặt lại form. Bấm Lưu để áp dụng.");
  }

  const groupDefs = SETTING_DEFINITIONS.filter((d) => d.group === activeGroup);
  const activeGroupLabel =
    SETTING_GROUPS.find((g) => g.value === activeGroup)?.label ?? "";

  return (
    <div className="space-y-4">
      {/* Group tabs */}
      <div className="flex flex-wrap gap-1 border-b">
        {SETTING_GROUPS.map((g) => (
          <button
            key={g.value}
            type="button"
            onClick={() => setActiveGroup(g.value)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeGroup === g.value
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Settings fields for active group */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold mb-4">{activeGroupLabel}</h2>
        <div className="space-y-5">
          {groupDefs.map((def) => (
            <FieldRow
              key={def.key}
              def={def}
              value={values[def.key] ?? ""}
              onChange={(v) => handleChange(def.key, v)}
            />
          ))}
        </div>
      </div>

      {/* Sticky save bar */}
      <div className="sticky bottom-4 flex items-center justify-end gap-2 rounded-lg border bg-card/95 backdrop-blur p-3 shadow-lg">
        <button
          type="button"
          onClick={handleReset}
          className="btn btn-outline"
          disabled={saving}
        >
          <RotateCcw className="h-4 w-4" />
          Đặt lại mặc định
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="btn btn-primary"
          disabled={saving}
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang lưu...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Lưu cài đặt
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function FieldRow({
  def,
  value,
  onChange,
}: {
  def: SettingDefinition;
  value: string;
  onChange: (v: string) => void;
}) {
  const fieldId = `setting-${def.key}`;

  return (
    <div className="grid gap-2 md:grid-cols-3 md:items-start">
      <div className="md:col-span-1">
        <label htmlFor={fieldId} className="text-sm font-medium">
          {def.label}
        </label>
        {def.helpText && (
          <p className="text-xs text-muted-foreground mt-0.5">{def.helpText}</p>
        )}
      </div>
      <div className="md:col-span-2">
        {def.type === "boolean" ? (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              id={fieldId}
              type="checkbox"
              checked={value === "true"}
              onChange={(e) => onChange(e.target.checked ? "true" : "false")}
              className="h-4 w-4 rounded border-input"
            />
            <span className="text-sm text-muted-foreground">
              {value === "true" ? "Bật" : "Tắt"}
            </span>
          </label>
        ) : def.type === "textarea" ? (
          <textarea
            id={fieldId}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={def.placeholder}
            rows={3}
            className="input"
          />
        ) : (
          <input
            id={fieldId}
            type={def.type === "number" ? "number" : def.type === "email" ? "email" : "text"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={def.placeholder}
            className="input"
          />
        )}
        <p className="text-[10px] text-muted-foreground mt-1 font-mono">{def.key}</p>
      </div>
    </div>
  );
}