import SellerCard from '../SellerCard'

export default function SellerCardExample() {
  return (
    <div className="max-w-sm">
      <SellerCard
        name="Sarah Johnson"
        verified={true}
        memberSince="2022"
        activeListings={5}
        responseTime="< 1 hour"
      />
    </div>
  )
}
