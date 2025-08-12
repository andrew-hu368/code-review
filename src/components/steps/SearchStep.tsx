import type { Dispatch, SetStateAction } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Radio from '../ui/Radio'

interface SearchStepProps {
    isRoundtrip: boolean
    setIsRoundtrip: Dispatch<SetStateAction<boolean>>
    departureDate: string
    setDepartureDate: Dispatch<SetStateAction<string>>
    returnDate: string
    setReturnDate: Dispatch<SetStateAction<string>>
    passengers: number
    setPassengers: Dispatch<SetStateAction<number>>
    onContinue: () => void
}

export function SearchStep({
    isRoundtrip,
    setIsRoundtrip,
    departureDate,
    setDepartureDate,
    returnDate,
    setReturnDate,
    passengers,
    setPassengers,
    onContinue,
}: SearchStepProps) {
    return (
        <div className="max-w-2xl mx-auto p-6 bg-white min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Book Your Flight</h1>
            <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-3">Trip Type:</label>
                    <div className="flex gap-4">
                        <Radio label="Roundtrip" checked={isRoundtrip} onChange={() => setIsRoundtrip(true)} />
                        <Radio label="One-way" checked={!isRoundtrip} onChange={() => setIsRoundtrip(false)} />
                    </div>
                </div>

                <Input
                    label="Departure Date:"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                />

                {isRoundtrip && (
                    <Input
                        label="Return Date:"
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                    />
                )}

                <Input
                    label="Passengers:"
                    type="number"
                    min={1}
                    max={10}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    placeholder="Number of passengers"
                />

                <Button
                    onClick={onContinue}
                    disabled={!departureDate || (isRoundtrip && !returnDate)}
                    fullWidth
                >
                    Continue
                </Button>
            </div>
        </div>
    )
}

export default SearchStep


