const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const getUserPremiumById=async(userId:string)=>{
    const response=await fetch(`${BASE_URL}/users/${userId}/premium`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json'
        }
    })
    return response.json()
}