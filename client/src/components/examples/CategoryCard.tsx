import CategoryCard from '../CategoryCard'

export default function CategoryCardExample() {
  return (
    <div className="max-w-sm">
      <CategoryCard
        name="MTB"
        image="https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&h=600&fit=crop"
        hoverImage="https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=800&h=600&fit=crop"
        slug="mtb"
      />
    </div>
  )
}
