import type { CookingClass } from "@/data/classes";

export function ClassTimetable({
  cookingClasses,
}: {
  cookingClasses: CookingClass[];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-brand/10 bg-white">
      <table className="w-full min-w-[36rem] border-collapse text-left">
        <caption className="sr-only">Cooking class options and availability</caption>
        <thead className="bg-brand/5 text-sm text-brand">
          <tr>
            <th className="px-5 py-4 font-semibold" scope="col">
              Class
            </th>
            <th className="px-5 py-4 font-semibold" scope="col">
              Duration
            </th>
            <th className="px-5 py-4 font-semibold" scope="col">
              Availability
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand/10">
          {cookingClasses.map((cookingClass) => (
            <tr key={cookingClass.slug}>
              <th className="px-5 py-4 font-medium" scope="row">
                {cookingClass.title}
              </th>
              <td className="px-5 py-4 text-muted">{cookingClass.duration}</td>
              <td className="px-5 py-4 text-muted">By arrangement</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
