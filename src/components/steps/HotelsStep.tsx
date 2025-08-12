import Button from '../ui/Button'
import Card from '../ui/Card'
import type { Hotel } from '../../types'

interface HotelsStepProps {
    needsHotel: boolean
    isLoading: boolean
    hotels: Hotel[]
    onDecision: (needsHotel: boolean) => void
    onSelect: (hotel: Hotel) => void
}

export function HotelsStep({ needsHotel, isLoading, hotels, onDecision, onSelect }: HotelsStepProps) {
    return (
        <div className="max-w-4xl mx-auto p-6 bg-white min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Do you need a hotel?</h1>
            <div className="flex gap-4 mb-8 justify-center">
                <Button variant="success" onClick={() => onDecision(true)}>
                    Yes, show hotels
                </Button>
                <Button variant="secondary" onClick={() => onDecision(false)}>
                    No, proceed to payment
                </Button>
            </div>

            {needsHotel && (
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">Available Hotels</h2>
                    {isLoading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map((index) => (
                                <Card key={index} className="animate-pulse">
                                    <div className="flex justify-between items-center">
                                        <div className="flex-1">
                                            <div className="h-5 bg-gray-200 rounded w-2/5 mb-2"></div>
                                            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                                        </div>
                                        <div className="text-right">
                                            <div className="h-6 bg-gray-200 rounded w-14 mb-1"></div>
                                            <div className="h-3 bg-gray-200 rounded w-16"></div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {hotels.map((hotel) => (
                                <Card
                                    key={hotel.id}
                                    className="cursor-pointer transition-all hover:bg-gray-50 hover:shadow-md hover:border-blue-300"
                                    onClick={() => onSelect(hotel)}
                                >
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-800 mb-1">
                                                {hotel.image} {hotel.name}
                                            </h3>
                                            <p className="text-gray-600">{'⭐'.repeat(hotel.rating)} ({hotel.rating} stars)</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-gray-800">${hotel.price}</p>
                                            <p className="text-xs text-gray-500">per night</p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default HotelsStep


