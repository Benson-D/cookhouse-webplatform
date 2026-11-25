import { CHButton, CHLink, SearchIcon } from "@/components/common";
import { FilterDropdown } from "./FilterDropdown";
import type { Tag } from "../../types";

/** Search field, favorites toggle, the filters panel trigger, and the new-recipe action. */
export function RecipeToolbar({
  search,
  onSearchChange,
  favoritesOnly,
  onFavoritesOnlyChange,
  panelTags,
  selectedTagIds,
  onToggleTag,
  maxCookingTime,
  onSetMaxCookingTime,
  activeFilterCount,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  favoritesOnly: boolean;
  onFavoritesOnlyChange: (value: boolean) => void;
  panelTags: Tag[];
  selectedTagIds: string[];
  onToggleTag: (tagId: string) => void;
  maxCookingTime: number | null;
  onSetMaxCookingTime: (value: number | null) => void;
  activeFilterCount: number;
}) {
  return (
    <div className="flex flex-col gap-3 px-[22px] pb-3.5 pt-[18px] md:flex-row md:flex-wrap md:items-center">
      <div className="flex min-w-[180px] flex-1 items-center gap-[9px] rounded-lg border border-line bg-surface-2 px-3 py-2">
        <SearchIcon className="text-ink-faint" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search recipes"
          aria-label="Search recipes"
          className="w-full bg-transparent text-[13.5px] text-ink placeholder:text-ink-faint focus:outline-none"
        />
      </div>

      <CHButton
        pressed={favoritesOnly}
        onClick={() => onFavoritesOnlyChange(!favoritesOnly)}
        className="w-full text-center md:w-auto"
      >
        ♥ Favorites
      </CHButton>

      <FilterDropdown
        tags={panelTags}
        selectedTagIds={selectedTagIds}
        onToggleTag={onToggleTag}
        maxCookingTime={maxCookingTime}
        onSetMaxCookingTime={onSetMaxCookingTime}
        activeCount={activeFilterCount}
      />

      <CHLink variant="primary" href="/recipes/new" className="w-full text-center md:w-auto">
        New recipe
      </CHLink>
    </div>
  );
}
