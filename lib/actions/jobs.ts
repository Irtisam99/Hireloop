import type { NewJob } from "@/lib/types/jobs"
import type { CreateJobApplicationInput } from "@/lib/types/applications"
import type { JobApplication } from "@/lib/types/applications"
const BASE_URL=process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"



export const createJob=async(data:NewJob)=>{
    const res=await fetch(`${BASE_URL}/jobs`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify(data),
    })
    return res.json()
}

export const deleteJob=async(jobId:string)=>{
    const res=await fetch(`${BASE_URL}/jobs/${jobId}`,{
        method:"DELETE",
    })
    return res.json()
}

export async function applyToJob(data: CreateJobApplicationInput): Promise<{ insertedId: string }> {
    const response=await fetch(`${BASE_URL}/applications`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify(data),
    })
    const result: { insertedId?: string; error?: string } = await response.json()
    if (!response.ok || !result.insertedId) {
        throw new Error(result.error ?? "Unable to submit your application.")
    }

    return { insertedId: result.insertedId }
}


// Get Applications

export const getApplications=async(query=''): Promise<JobApplication[]>=>{
    const res=await fetch(`${BASE_URL}/applications?${query}`)
    if (!res.ok) {
        throw new Error("Unable to load applications.")
    }

    return res.json()
}


export const getApplicationsCount=async(query=''): Promise<{count:number}>=>{
    const res=await fetch(`${BASE_URL}/applications/count?${query}`)
    if (!res.ok) {
        throw new Error("Unable to load count.")
    }

    return res.json()
}