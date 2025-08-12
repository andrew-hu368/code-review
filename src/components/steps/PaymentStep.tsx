import Button from '../ui/Button'
import Card from '../ui/Card'
import type { Flight, Hotel } from '../../types'

interface PaymentStepProps {
    selectedFlight: Flight | null
    selectedHotel: Hotel | null
    passengers: number
    isRoundtrip: boolean
    onStartNew: () => void
}

function getTotalPrice(selectedFlight: Flight | null, passengers: number, isRoundtrip: boolean, selectedHotel: Hotel | null) {
    let total = selectedFlight ? selectedFlight.price * passengers : 0
    if (isRoundtrip) total *= 2
    if (selectedHotel) total += selectedHotel.price
    return total
}

export function PaymentStep({ selectedFlight, selectedHotel, passengers, isRoundtrip, onStartNew }: PaymentStepProps) {
    return (
        <div className="max-w-2xl mx-auto p-6 bg-white min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Confirm Your Booking</h1>

            <Card className="mb-6 bg-gray-50">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Booking Summary</h3>

                {selectedFlight && (
                    <div className="mb-4 pb-4 border-b border-gray-200">
                        <h4 className="text-lg font-medium text-gray-700 mb-2">Flight Details</h4>
                        <p className="text-gray-600">{selectedFlight.airline}</p>
                        <p className="text-gray-600">
                            {selectedFlight.departure} - {selectedFlight.arrival}
                        </p>
                        <p className="text-gray-600">
                            {passengers} passenger{passengers > 1 ? 's' : ''} • {isRoundtrip ? 'Roundtrip' : 'One-way'}
                        </p>
                        <p className="text-gray-600">
                            Flight cost: ${selectedFlight.price * passengers}
                            {isRoundtrip ? ' x 2 = $' + selectedFlight.price * passengers * 2 : ''}
                        </p>
                    </div>
                )}

                {selectedHotel && (
                    <div className="mb-4 pb-4 border-b border-gray-200">
                        <h4 className="text-lg font-medium text-gray-700 mb-2">Hotel Details</h4>
                        <p className="text-gray-600">{selectedHotel.name}</p>
                        <p className="text-gray-600">{'⭐'.repeat(selectedHotel.rating)} ({selectedHotel.rating} stars)</p>
                        <p className="text-gray-600">Hotel cost: ${selectedHotel.price} per night</p>
                    </div>
                )}

                <div className="pt-4">
                    <h3 className="text-2xl font-bold text-gray-800">Total: ${getTotalPrice(selectedFlight, passengers, isRoundtrip, selectedHotel)}</h3>
                </div>
            </Card>

            <Button
                onClick={() => alert('Payment successful! Thank you for your booking.')}
                className="mb-3"
                fullWidth
            >
                Confirm Payment
            </Button>

            <Button onClick={onStartNew} variant="ghost" fullWidth>
                Start New Search
            </Button>
        </div>
    )
}

export default PaymentStep


