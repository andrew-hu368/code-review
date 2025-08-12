import type { Flight, Hotel } from './types'

function randomDelay(minMs = 400, maxMs = 1600): Promise<void> {
    const delayMs = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs
    return new Promise((resolve) => setTimeout(resolve, delayMs))
}

const FLIGHTS: Flight[] = [
    { id: '1', airline: 'Delta Airlines', departure: '08:00', arrival: '11:30', duration: '3h 30m', price: 299 },
    { id: '2', airline: 'American Airlines', departure: '14:15', arrival: '17:45', duration: '3h 30m', price: 349 },
    { id: '3', airline: 'United Airlines', departure: '19:20', arrival: '22:50', duration: '3h 30m', price: 279 },
]

const HOTELS: Hotel[] = [
    { id: '1', name: 'Grand Plaza Hotel', rating: 4, price: 150, image: '🏨' },
    { id: '2', name: 'City Center Inn', rating: 3, price: 89, image: '🏩' },
    { id: '3', name: 'Luxury Resort & Spa', rating: 5, price: 299, image: '🏖️' },
]

export async function getFlights(): Promise<Flight[]> {
    await randomDelay(500, 2000)
    return FLIGHTS
}

export async function getHotels(): Promise<Hotel[]> {
    await randomDelay(400, 1800)
    return HOTELS
}


