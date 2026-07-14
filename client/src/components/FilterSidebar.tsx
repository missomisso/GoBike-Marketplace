import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState } from "react";
import { BikeIcon } from "@/components/BikeIcon";

export default function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);

  const categories = [
    { id: "mtb", label: "Mountain Bikes", icon: "mountain-bike" },
    { id: "road", label: "Road Bikes", icon: "road-bike" },
    { id: "gravel", label: "Gravel Bikes", icon: "gravel-bike" },
    { id: "foldie", label: "Folding Bikes", icon: "foldie" },
    { id: "ebike", label: "Electric Bikes", icon: "e-bike" },
    { id: "city", label: "City Bikes", icon: "city-commuter" },
    { id: "kids", label: "Kids Bikes", icon: "kids-bike" },
  ];

  const conditions = [
    { id: "excellent", label: "Excellent" },
    { id: "good", label: "Good" },
    { id: "fair", label: "Fair" },
  ];

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    setSelectedCategories(prev =>
      checked ? [...prev, categoryId] : prev.filter(id => id !== categoryId)
    );
    console.log("Category changed:", categoryId, checked);
  };

  const handleConditionChange = (conditionId: string, checked: boolean) => {
    setSelectedConditions(prev =>
      checked ? [...prev, conditionId] : prev.filter(id => id !== conditionId)
    );
    console.log("Condition changed:", conditionId, checked);
  };

  const handleApplyFilters = () => {
    console.log("Filters applied:", {
      priceRange,
      categories: selectedCategories,
      conditions: selectedConditions,
    });
  };

  const handleClearFilters = () => {
    setPriceRange([0, 5000]);
    setSelectedCategories([]);
    setSelectedConditions([]);
    console.log("Filters cleared");
  };

  return (
    <Card className="p-4" data-testid="card-filters">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">Filters</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearFilters}
            data-testid="button-clear-filters"
          >
            Clear
          </Button>
        </div>

        <Accordion type="multiple" defaultValue={["price", "category", "condition"]} className="w-full">
          <AccordionItem value="price">
            <AccordionTrigger data-testid="accordion-price">Price Range</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-2">
                <Slider
                  min={0}
                  max={10000}
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  data-testid="slider-price"
                />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground" data-testid="text-min-price">
                    ${priceRange[0].toLocaleString()}
                  </span>
                  <span className="text-muted-foreground" data-testid="text-max-price">
                    ${priceRange[1].toLocaleString()}
                  </span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="category">
            <AccordionTrigger data-testid="accordion-category">Category</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center gap-2">
                    <Checkbox
                      id={category.id}
                      checked={selectedCategories.includes(category.id)}
                      onCheckedChange={(checked) =>
                        handleCategoryChange(category.id, checked as boolean)
                      }
                      data-testid={`checkbox-category-${category.id}`}
                    />
                    <Label
                      htmlFor={category.id}
                      className="flex items-center gap-1.5 text-sm cursor-pointer"
                    >
                      <BikeIcon name={category.icon} className="w-4 h-4" />
                      {category.label}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="condition">
            <AccordionTrigger data-testid="accordion-condition">Condition</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                {conditions.map((condition) => (
                  <div key={condition.id} className="flex items-center gap-2">
                    <Checkbox
                      id={condition.id}
                      checked={selectedConditions.includes(condition.id)}
                      onCheckedChange={(checked) =>
                        handleConditionChange(condition.id, checked as boolean)
                      }
                      data-testid={`checkbox-condition-${condition.id}`}
                    />
                    <Label
                      htmlFor={condition.id}
                      className="text-sm cursor-pointer"
                    >
                      {condition.label}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Button
          className="w-full"
          onClick={handleApplyFilters}
          data-testid="button-apply-filters"
        >
          Apply Filters
        </Button>
      </div>
    </Card>
  );
}
