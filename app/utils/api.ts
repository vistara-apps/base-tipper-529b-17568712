import axios from 'axios'
import { init, fetchQuery } from 'airstack-web'
import { User, CreatorProfile, Tip } from '../models'

// Initialize Airstack with API key
// Replace with your actual Airstack API key in production
const AIRSTACK_API_KEY = process.env.NEXT_PUBLIC_AIRSTACK_API_KEY || 'your_airstack_api_key'
init(AIRSTACK_API_KEY)

// Base API URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api'

/**
 * Get user profile by Farcaster ID
 */
export const getUserByFarcasterId = async (farcasterId: string): Promise<User | null> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users/${farcasterId}`)
    return response.data
  } catch (error) {
    console.error('Error fetching user:', error)
    return null
  }
}

/**
 * Create or update user
 */
export const saveUser = async (user: Partial<User>): Promise<User> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/users`, user)
    return response.data
  } catch (error) {
    console.error('Error saving user:', error)
    throw error
  }
}

/**
 * Get creator profile by user ID
 */
export const getCreatorProfile = async (userId: string): Promise<CreatorProfile | null> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/creators/${userId}`)
    return response.data
  } catch (error) {
    console.error('Error fetching creator profile:', error)
    return null
  }
}

/**
 * Create or update creator profile
 */
export const saveCreatorProfile = async (profile: Partial<CreatorProfile>): Promise<CreatorProfile> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/creators`, profile)
    return response.data
  } catch (error) {
    console.error('Error saving creator profile:', error)
    throw error
  }
}

/**
 * Record a new tip
 */
export const recordTip = async (tip: Partial<Tip>): Promise<Tip> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/tips`, tip)
    return response.data
  } catch (error) {
    console.error('Error recording tip:', error)
    throw error
  }
}

/**
 * Get tips received by a user
 */
export const getTipsReceived = async (userId: string): Promise<Tip[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/tips/received/${userId}`)
    return response.data
  } catch (error) {
    console.error('Error fetching received tips:', error)
    return []
  }
}

/**
 * Get tips sent by a user
 */
export const getTipsSent = async (userId: string): Promise<Tip[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/tips/sent/${userId}`)
    return response.data
  } catch (error) {
    console.error('Error fetching sent tips:', error)
    return []
  }
}

/**
 * Get Farcaster profile data using Airstack
 */
export const getFarcasterProfile = async (farcasterId: string) => {
  const query = `
    query GetFarcasterUser {
      Socials(
        input: {filter: {identity: {_eq: "${farcasterId}"}, dappName: {_eq: farcaster}}, blockchain: ethereum}
      ) {
        Social {
          profileName
          profileDisplayName
          profileImage
          profileBio
          userAssociatedAddresses
        }
      }
    }
  `

  try {
    const { data, error } = await fetchQuery(query)
    
    if (error || !data?.Socials?.Social?.[0]) {
      console.error('Error fetching Farcaster profile:', error)
      return null
    }
    
    return data.Socials.Social[0]
  } catch (error) {
    console.error('Error in Airstack query:', error)
    return null
  }
}

