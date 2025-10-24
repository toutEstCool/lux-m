import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Button } from "../ui/button";
import { filtersMock } from "../mock-data/filters-menu";
import { Checkbox } from "../ui/checkbox";

interface FiltersBlockProps {
  filtersOpen: boolean;
  setFiltersOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const FiltersBlock: React.FC<FiltersBlockProps> = ({
  filtersOpen,
  setFiltersOpen,
}) => {
  const [filterValues, setFilterValues] = useState<Record<string, any>>({});

  const resetFilters = () => setFilterValues({});
  const toggleOption = (filterTitle: string, option: string, type: string) => {
    setFilterValues((prev) => {
      if (type === "single") {
        return { ...prev, [filterTitle]: option };
      } else {
        const prevValues: string[] = prev[filterTitle] || [];
        return {
          ...prev,
          [filterTitle]: prevValues.includes(option)
            ? prevValues.filter((v) => v !== option)
            : [...prevValues, option],
        };
      }
    });
  };

  return (
    <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
      <SheetContent
        side="right"
        className="w-full max-w-md p-3.5 bg-white h-full"
      >
        <SheetHeader className="w-full flex items-center mt-9">
          <SheetTitle className="flex-1">
            <div className="flex gap-2 flex-wrap">
              <Button
                className="flex-1"
                variant="secondary"
                onClick={resetFilters}
              >
                Сбросить фильтры
              </Button>
              <Button
                className="flex-1"
                onClick={() => alert("Показать анкеты")}
              >
                Показать анкеты
              </Button>
            </div>
          </SheetTitle>
        </SheetHeader>
        <div className="space-y-6">
          {filtersMock.map((filter) => (
            <div key={filter.title}>
              <h4 className="font-semibold mb-2">{filter.title}</h4>
              <div className="flex gap-2 flex-wrap">
                {filter.options.map((option) => {
                  const isSelected =
                    filter.type === "single"
                      ? filterValues[filter.title] === option
                      : (filterValues[filter.title] || []).includes(option);

                  if (filter.type === "single") {
                    return (
                      <button
                        key={option}
                        className={`px-3 py-1 rounded border ${
                          isSelected ? "bg-blue-500 text-white" : "bg-gray-200"
                        }`}
                        onClick={() =>
                          toggleOption(filter.title, option, filter.type)
                        }
                      >
                        {option}
                      </button>
                    );
                  } else {
                    return (
                      <label
                        key={option}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() =>
                            toggleOption(filter.title, option, filter.type)
                          }
                          className="w-4 h-4 border border-gray-300 rounded
                                               data-[state=checked]:bg-blue-500
                                               data-[state=checked]:border-blue-500"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  }
                })}
              </div>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
};
