import { jobs } from "@/data/jobs";

export default function JobDetails({
  params,
}: {
  params: {
    id: string;
  };
}) {

  const job = jobs.find(
    (job) => job.id === params.id
  );

  if (!job) {
    return <div>Job not found</div>;
  }

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        {job.title}
      </h1>

      <p className="mt-2">
        {job.company}
      </p>

      <p>{job.location}</p>

      <p className="my-5">
        {job.description}
      </p>

      <form className="space-y-3">

        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 w-full"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 w-full"
        />

        <textarea
          placeholder="Cover Letter"
          className="border p-2 w-full"
        />

        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Apply
        </button>

      </form>

    </div>
  );
}