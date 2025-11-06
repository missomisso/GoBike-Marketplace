import ListingCard from '../ListingCard'

export default function ListingCardExample() {
  return (
    <div className="max-w-sm">
      <ListingCard
        id="1"
        title="Trek Mountain Bike - Excellent Condition"
        price={850}
        condition="Excellent"
        location="San Francisco, CA"
        image="https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&h=600&fit=crop"
        year={2022}
        size="Large"
        category="Mountain"
        createdAt={new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)}
      />
    </div>
  )
}
