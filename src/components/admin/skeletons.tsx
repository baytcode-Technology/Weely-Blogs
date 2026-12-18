import { Bone } from "@/components/ui/skeleton";

export function AdminFrameSkeleton() {
  return (
    <div className="flex min-h-screen">
      <div className="w-60 shrink-0 bg-primary" />
      <div className="flex-1 px-6 py-8 sm:px-10">
        <Bone className="h-10 w-40" />
        <Bone className="mt-3 h-4 w-72" />
        <Bone className="mt-8 h-80 w-full rounded-2xl" />
      </div>
    </div>
  );
}

function HeadingSkeleton() {
  return (
    <div className="mb-6">
      <Bone className="h-10 w-40" />
      <Bone className="mt-3 h-4 w-80" />
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-card">
      <Bone className="m-5 h-7 w-40" />
      <div className="space-y-3 px-5 pb-5">
        <Bone className="h-10 w-full" />
        <Bone className="h-10 w-full" />
        <Bone className="h-10 w-full" />
      </div>
    </div>
  );
}

export function HeroAdminSkeleton() {
  return (
    <div>
      <HeadingSkeleton />
      <div className="grid gap-8 rounded-2xl border border-line bg-card p-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          <Bone className="h-4 w-20" />
          <Bone className="h-10 w-full" />
          <Bone className="h-4 w-16" />
          <Bone className="h-10 w-full" />
          <Bone className="h-4 w-20" />
          <Bone className="h-24 w-full" />
          <Bone className="h-10 w-28 rounded-lg" />
        </div>
        <div>
          <Bone className="aspect-[16/10] w-full rounded-xl" />
          <Bone className="mt-3 h-10 w-36 rounded-lg" />
        </div>
      </div>
      <TableSkeleton />
    </div>
  );
}

export function RecordAdminSkeleton() {
  return (
    <div>
      <HeadingSkeleton />
      <div className="grid gap-5 rounded-2xl border border-line bg-card p-6">
        <Bone className="h-4 w-24" />
        <Bone className="h-10 w-full" />
        <Bone className="h-4 w-20" />
        <Bone className="h-10 w-full" />
        <Bone className="h-24 w-full" />
        <Bone className="h-10 w-32 rounded-lg" />
      </div>
      <TableSkeleton />
    </div>
  );
}
