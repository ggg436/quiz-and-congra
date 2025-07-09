"use server";

// import { auth, currentUser } from "@clerk/nextjs";
import { stripe } from "@/lib/stripe";
import { absoluteUrl } from "@/lib/utils";
// import { getUserSubscription } from "@/db/queries";

const returnUrl = absoluteUrl("/shop");

export const createStripeUrl = async () => {
  // Clerk and DB logic removed
  throw new Error("User authentication and subscription logic removed.");
};
