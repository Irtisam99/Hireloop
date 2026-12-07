import type { ChangeEventHandler } from "react"

export type JobFilterOption = {
  label: string
  count: number
}

type JobFiltersProps = {
  jobTypes: JobFilterOption[]
  jobCategories: JobFilterOption[]
  onJobTypeChange: ChangeEventHandler<HTMLInputElement>
  onJobCategoryChange: ChangeEventHandler<HTMLInputElement>
  selectedJobType: string | null
  selectedJobCategory: string | null
}

export function JobFilters({
  jobTypes,
  jobCategories,
  onJobTypeChange,
  onJobCategoryChange,
  selectedJobType,
  selectedJobCategory,
}: JobFiltersProps) {
  return (
    <aside className="h-fit rounded-lg border border-white/[0.08] bg-[#141416] p-4">
      <h2 className="text-sm font-semibold text-neutral-100">Filters</h2>
      <fieldset className="mt-4">
        <legend className="text-xs font-medium text-neutral-300">Job Type</legend>
        <div className="mt-3 space-y-2">
          {jobTypes.map(({ label, count }) => (
            <label
              key={label}
              className="flex cursor-pointer items-center gap-2 text-[11px] text-neutral-400"
            >
              <input
                type="checkbox"
                name="jobType"
                value={label}
                checked={selectedJobType === label}
                onChange={onJobTypeChange}
                className="size-3.5 accent-white"
              />
              <span className="flex-1">{label}</span>
              <span className="text-[10px] text-neutral-500">
                {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-5 border-t border-white/[0.07] pt-4">
        <legend className="text-xs font-medium text-neutral-300">Job Category</legend>
        <div className="mt-3 space-y-2">
          {jobCategories.map(({ label, count }) => (
            <label
              key={label}
              className="flex cursor-pointer items-center gap-2 text-[11px] text-neutral-400"
            >
              <input
                type="checkbox"
                name="category"
                value={label}
                checked={selectedJobCategory === label}
                onChange={onJobCategoryChange}
                className="size-3.5 accent-white"
              />
              <span className="flex-1">{label}</span>
              <span className="text-[10px] text-neutral-500">
                {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </aside>
  )
}
