import Link from "next/link";
import { jobs } from "@/data/jobs";

export default function JobsPage({
  searchParams,
}: {
  searchParams: {
    location?: string;
  };
}) {

  const location =
    searchParams.location || "";

  const filteredJobs = jobs.filter((job) =>
    job.location
      .toLowerCase()
      .includes(location.toLowerCase())
  );

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Jobs
      </h1>

      <form className="flex gap-2 mb-5">

        <input
          type="text"
          name="location"
          placeholder="Filter by location"
          defaultValue={location}
          className="border p-2"
        />

        <button
          className="bg-black text-white px-4"
        >
          Search
        </button>

      </form>

      <div className="space-y-4">

        {filteredJobs.map((job) => (

          <div
            key={job.id}
            className="border p-4 rounded"
          >

            <h2 className="font-bold text-xl">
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