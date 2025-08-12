import Card from '../ui/Card'
import type { Flight } from '../../types'

interface FlightsStepProps {
    isLoading: boolean
    flights: Flight[]
    passengers: number
    isRoundtrip: boolean
    onSelect: (flight: Flight) => void
}

export function FlightsStep({ isLoading, flights, passengers, isRoundtrip, onSelect }: FlightsStepProps) {
    return (
        <div className="max-w-4xl mx-auto p-6 bg-white min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Select Your Flight</h1>

            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map((index) => (
                        <Card key={index} className="animate-pulse">
                            <div className="flex justify-between items-center">
                                <div className="flex-1">
                                    <div className="h-5 bg-gray-200 rounded w-1/3 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                </div>
                                <div className="text-right">
                                    <div className="h-6 bg-gray-200 rounded w-16 mb-1"></div>
                                    <div className="h-3 bg-gray-200 rounded w-12"></div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    {flights.map((flight) => (
                        <Card
                            key={flight.id}
                            className="cursor-pointer transition-all hover:bg-gray-50 hover:shadow-md hover:border-blue-300"
                            onClick={() => onSelect(flight)}
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-1">{flight.airline}</h3>
                                    <p className="text-gray-600">
                                        {flight.departure} - {flight.arrival} ({flight.duration})
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-gray-800">
                                        ${flight.price * passengers}
                                        {isRoundtrip && ' x2'}
                                    </p>
                                    <p className="text-xs text-gray-500">per person{isRoundtrip ? ' roundtrip' : ''}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}

export default FlightsStep


