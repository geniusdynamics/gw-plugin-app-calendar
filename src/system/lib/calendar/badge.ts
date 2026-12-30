import { and, count, eq, gt, ne, or } from "drizzle-orm";
import type { AppBadge } from "@genius/workspace-plugin-sdk";
import { getDb } from "@genius/workspace-plugin-sdk/host/db";
import { calendarEvents } from "@genius/workspace-plugin-sdk/host/db/schema";

/** Invitations still waiting for an answer, for events that are not over yet. */
export async function waitingInvitationCount(ctx: Parameters<AppBadge>[0]): Promise<number> {
	const [row] = await getDb(ctx.env as CloudflareEnv).select({ total: count() }).from(calendarEvents).where(and(
		eq(calendarEvents.userId, ctx.user.id),
		eq(calendarEvents.responseStatus, "needs-action"),
		or(gt(calendarEvents.endsAt, new Date()), ne(calendarEvents.repeat, "none")),
	));
	return Number(row?.total) || 0;
}
