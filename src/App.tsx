import { useState, useEffect } from 'react'
import type { Flight, Hotel } from './types'
import SearchStep from './components/steps/SearchStep'
import FlightsStep from './components/steps/FlightsStep'
import HotelsStep from './components/steps/HotelsStep'
import PaymentStep from './components/steps/PaymentStep'
import { getFlights, getHotels } from './api'

function App() {
  const [departureDate, setDepartureDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [passengers, setPassengers] = useState(1)
  const [isRoundtrip, setIsRoundtrip] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingHotels, setIsLoadingHotels] = useState(false)
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null)
  const [needsHotel, setNeedsHotel] = useState<boolean | null>(null)
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null)
  const [flights, setFlights] = useState<Flight[]>([])
  const [hotels, setHotels] = useState<Hotel[]>([])

  const handleSearch = () => {
    // start a new search flow and fetch flights
    setIsLoading(true)
    setFlights([])
    setSelectedFlight(null)
    setNeedsHotel(null)
    setSelectedHotel(null)
    setHotels([])
    getFlights()
      .then((data) => {
        setFlights(data)
      })
      .finally(() => {
        setIsLoading(false)
      })

  }

  const handleFlightSelect = (flight: Flight) => {
    setSelectedFlight(flight)
    // force hotel decision anew after selecting a flight
    setNeedsHotel(null)
  }

  const handleHotelDecision = (needsHotel: boolean) => {
    setNeedsHotel(needsHotel)
  }

  // fetch hotels when user decided they need a hotel
  useEffect(() => {
    if (needsHotel !== true || !selectedFlight) return
    let isCancelled = false
    setIsLoadingHotels(true)
    getHotels()
      .then((data) => {
        if (!isCancelled) setHotels(data)
      })
      .finally(() => {
        if (!isCancelled) setIsLoadingHotels(false)
      })
    return () => {
      isCancelled = true
    }
  }, [needsHotel, selectedFlight])

  // clear hotels when toggling off need
  useEffect(() => {
    if (needsHotel !== true) setHotels([])
  }, [needsHotel])

  const handleHotelSelect = (hotel: Hotel) => {
    setSelectedHotel(hotel)
  }

  // pricing handled in PaymentStep

  // derive which step to render from existing variables
  // 1) Search step: no flight selected and no flights fetched/being fetched
  if (!selectedFlight && flights.length === 0 && !isLoading) {
    return (
      <SearchStep
        isRoundtrip={isRoundtrip}
        setIsRoundtrip={setIsRoundtrip}
        departureDate={departureDate}
        setDepartureDate={setDepartureDate}
        returnDate={returnDate}
        setReturnDate={setReturnDate}
        passengers={passengers}
        setPassengers={setPassengers}
        onContinue={handleSearch}
      />
    )
  }

  // 2) Flights step: flight not selected yet, but we are loading or have flight options
  if (!selectedFlight) {
    return (
      <FlightsStep
        isLoading={isLoading}
        flights={flights}
        passengers={passengers}
        isRoundtrip={isRoundtrip}
        onSelect={handleFlightSelect}
      />
    )
  }

  // 3) Hotels step: flight selected and either decision not made yet, or user wants a hotel but hasn't selected one
  if (needsHotel === null || (needsHotel === true && !selectedHotel)) {
    return (
      <HotelsStep
        needsHotel={needsHotel === true}
        isLoading={isLoadingHotels}
        hotels={hotels}
        onDecision={handleHotelDecision}
        onSelect={handleHotelSelect}
      />
    )
  }

  // 4) Payment step: either no hotel needed, or hotel selected
  return (
    <PaymentStep
      selectedFlight={selectedFlight}
      selectedHotel={selectedHotel}
      passengers={passengers}
      isRoundtrip={isRoundtrip}
      onStartNew={() => {
        setDepartureDate('')
        setReturnDate('')
        setPassengers(1)
        setIsRoundtrip(true)
        setIsLoading(false)
        setIsLoadingHotels(false)
        setSelectedFlight(null)
        setNeedsHotel(null)
        setSelectedHotel(null)
        setFlights([])
        setHotels([])
      }}
    />
  )
}

export default App
