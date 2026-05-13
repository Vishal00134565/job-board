import Link from "next/link";
import { jobs } from "@/data/jobs";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Job Board
      </h1>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="border p-4 rounded"
          >
            <h2 className="text-xl font-bold">
              {job.title}
            </h2>

            <p>{job.company}</p>

            <p>{job.location}</p>

            <Link
              href={`/jobs/${job.id}`}
              className="text-blue-500"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}