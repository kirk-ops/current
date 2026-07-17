import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import type { Activity, ActivityType } from "@/components/calls/types";

const activityIcons = {
  call: Phone,
  voicemail: MessageSquare,
  email: Mail,
  meeting: MapPin,
} satisfies Record<ActivityType, typeof Phone>;

type ActivityTimelineProps = {
  activities: Activity[];
};

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const groupedActivities = activities.reduce<Array<{ day: string; items: Activity[] }>>((groups, activity) => {
    const day = activity.timestamp.split(",")[0];
    const currentGroup = groups.at(-1);

    if (currentGroup?.day === day) {
      currentGroup.items.push(activity);
    } else {
      groups.push({ day, items: [activity] });
    }

    return groups;
  }, []);

  return (
    <aside className="bg-[#f8f8f6] px-6 py-8 xl:h-full xl:overflow-y-auto" aria-labelledby="activity-title">
      <h2 id="activity-title" className="text-[18px] font-semibold tracking-[-0.03em] text-[#292a2d]">Activity Timeline</h2>
      <p className="mt-1.5 text-[11px] text-[#989a9e]">A history of recent touchpoints</p>

      <div className="mt-9 space-y-8">
        {groupedActivities.map((group) => (
          <section key={group.day} aria-label={group.day}>
            <div className="flex items-center gap-3">
              <h3 className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8b8e93]">{group.day}</h3>
              <div className="h-px flex-1 bg-black/[0.055]" />
            </div>

            <ol className="mt-4 space-y-1">
              {group.items.map((activity) => {
                const Icon = activityIcons[activity.type];

                return (
                  <li key={activity.id} className="rounded-[16px] px-1 py-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[#63778a] shadow-[0_1px_3px_rgba(35,45,55,0.06)] ring-1 ring-black/[0.035]">
                        <Icon className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="text-[12px] font-semibold text-[#3d3f43]">{activity.title}</p>
                          <time className="shrink-0 text-[9px] text-[#9b9da1]">{activity.timestamp.split(", ").at(-1)}</time>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-[1.6] text-[#74767a]">{activity.detail}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </aside>
  );
}
