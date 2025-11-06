import CategoryCard from '../CategoryCard'
import { Mountain } from 'lucide-react'

export default function CategoryCardExample() {
  return (
    <div className="max-w-sm">
      <CategoryCard
        name="Mountain Bikes"
        icon={Mountain}
        image="https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&h=600&fit=crop"
        listingCount={142}
      />
    </div>
  )
}
