'use client';

import { useState } from "react"
import { applyToJob } from "@/lib/actions/jobs";
import { useSession } from "@/lib/auth-client";
import type { NewJob } from "@/lib/types/jobs"
import { useRouter } from "next/navigation";
import {toast} from  'sonner'
import { getApplicationsCount } from "@/lib/actions/jobs";
import { getUserPremiumById } from "@/lib/api/users";

type JobApplyProps = {
    job: NewJob & { _id: string }
}

const JobApply = ({job}: JobApplyProps) => {
    const router = useRouter();
    const { data: session } = useSession()
    const user=session?.user
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleApplyNow = async() => {
        if (!user) {
            router.push(`/sign-in?redirectTo=/browse-jobs/${job._id}`);
        }
        else if(user.role==='seeker'){

            // is premium user

            const premiumResult=await getUserPremiumById(user.id)
            console.log(premiumResult)

            // Number of jobs applied by this user

            const countResult=await getApplicationsCount(`applicantId=${user.id}`)

            if(!premiumResult.premium && countResult.count >= 10) {
                // ridrect to the payment page
                router.push('/checkout')
                return
            }
            
            setIsSubmitting(true)
            try {
                await applyToJob({
                    jobId: job._id,
                    userId: user.id,
                    email: user.email,
                    jobTitle: job.title,
                    companyName: job.company,
                    minSalary: job.minSalary,
                    maxSalary: job.maxSalary,
                    salaryFrequency: job.salaryFrequency,
                    deadline: job.deadline,
                    jobType: job.jobType,
                    location: job.location,
                    workMode: job.isRemote ? "Remote" : "On-site",
                    status: "Applied",
                    appliedAt: new Date().toISOString(),
                    isArchived: false,
                })
                toast.success("Application submitted successfully!");
                router.push('/browse-jobs')
            } catch (error) {
                toast.error(error instanceof Error ? error.message : "Unable to submit your application.")
            } finally {
                setIsSubmitting(false)
            }
         }
         else{
            toast.error("Only job seekers can apply for jobs.");
         }

        }
    return (
        <button
            onClick={handleApplyNow}
            disabled={isSubmitting}
            className="inline-flex h-9 items-center justify-center rounded-md bg-white px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
            {isSubmitting ? "Submitting..." : "Apply Now"}
        </button>
    );
}
export default JobApply;