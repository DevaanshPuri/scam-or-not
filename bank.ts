export const levels = ["Easy", "Medium", "Hard"] as const;
// brand | sender domain prefix | subject | context | request | link label | destination | clue | safe action | category | attachment
const records = `Pinevault|mailbox|Your card is BLOCKED!|We detected a purchase of $489.00 in a new city.|Confirm your PIN within 10 minutes or your card will be destroyed.|Unlock card|quickpin|A countdown pressures you to give away a secret PIN.|Call the number printed on your card.|Banking
Cloudnest|freeinbox|Final warnning about storage|Your photo library is over the free limit by 214 MB.|Enter your password now or lose all your photos tonight.|Save my files|cloud-rescue|A misspelled threat makes you rush before checking your storage.|Check storage inside the app.|Impersonation
Pixloop|badge-awards|You won a verified badge!|Your profile was picked for our creator spotlight.|Send us your login code to claim a free lifetime badge.|Claim badge|badge-awards|A prize is bait for a code that could let someone into your account.|Keep sign-in codes private and check profile settings.|Impersonation
Parcelark|drop-pay|Delivery failed • last attempt|We could not read the street number on parcel PK-559.|Pay $1.25 in the next hour to stop disposal of your package.|Redeliver now|rushpost|The tiny fee distracts from the threat to throw away your parcel.|Use the tracking number from your original order.|Delivery
Juniper Shop|prizeclub|Your $900 refund is ready|We are returning funds to our most loyal shoppers.|Buy a $25 voucher first to activate your refund.|Collect money|voucherbox|Paying upfront for a surprise refund is a warning sign.|Check the order history in your shopping account.|Refunds
Northline Studio|personalmail|Need a quick favor|It’s Theo, your director. I’m in a client meeting and can’t talk.|Buy six $100 gift cards and reply with the codes. Keep this between us.|View gift cards|cardstore|Secrecy and gift card codes make the money hard to recover.|Call Theo using your staff directory.|Workplace
Payfern|pay-now|Payment recieved • $650|The buyer has paid for your listing. Funds are on hold.|Send a $50 release fee today to receive the payment.|Release funds|transferdesk|You are asked to send money before receiving a sale payment.|Check your balance in the marketplace app.|Payments
Northline Studio|hr-desk|Salary slip correction|Payroll found an error in your December bonus.|Open the attached form and email us your banking password immediately.|Review salary|fastpay|Payroll does not need your banking password to correct a payslip.|Contact payroll through the staff portal.|Workplace|Salary correction.zip
Skycrate|border-mail|CUSTOMS PENALTY|Your international shipment has been detained at the border.|Upload your passport and pay today or face a $500 fine.|Clear customs|fee-center|A scary fine pushes you to hand over an identity document.|Check directly with the courier using your receipt.|Delivery
Filmpond|instantwins|Free movies for 10 years!|Your membership number won our holiday giveaway.|Enter your full card details in five minutes to keep your prize.|Redeem now|winpass|A free prize should not require card details under pressure.|Look for promotions in the official app.|Payments
Juniper Shop|junipershop|Thanks for your order #J142|We received your order for two linen towels. Your total was $32.80, including delivery.|We’ll send tracking details when the package leaves our warehouse.|View order|junipershop|The item, total and order number are easy to compare with a receipt.|Check your order history if you don’t recognize the purchase.|Shopping|Receipt-J142.pdf
Parcelark|parcelark|Out for delivery today|Package PK-181 from Cedar Books is on its way to Lake Street.|Your delivery window is 2–4 PM. We’ll leave it at reception as requested.|Track package|parcelark|The sender gives a delivery window and asks for no extra fee.|Match the tracking ID to the store receipt.|Delivery
Cloudnest|cloudnest|Your password was changed|Your password was updated today at 9:14 AM on a Windows device.|If this was you, no further action is needed. Otherwise, review your recent sessions in Settings.|View activity|cloudnest|It confirms an event without asking for your old password or code.|Open the app directly if you didn’t make this change.|Accounts
Filmpond|filmpond|Your plan renews next week|Your Family plan renews on December 22 for $12.99.|You can manage your plan at any time under Account → Membership.|Manage plan|filmpond|The date and price are clear and you can use the app instead.|Compare the plan with your subscription settings.|Subscriptions
Willow Dental|willowdental|Cleaning appointment confirmed|We’ve booked your cleaning for Friday at 11 AM with Dr. Vale.|Please arrive ten minutes early at our Garden Road office.|View appointment|willowdental|It describes a specific visit without requesting sensitive records.|Confirm the time with your clinic if unexpected.|Appointments
Pinevault|pinevault|November statement available|Your statement for the account ending in 2071 is now ready.|Open Documents in the mobile app to read or download your copy.|Statement help|pinevault|Only a partial account number appears and no credentials are requested.|Read statements in your banking app.|Banking
Northline Studio|northlinestudio|Lunch menu for Friday|The design team lunch is at noon in the courtyard. We’ve ordered vegetarian options too.|Please let Jess know by Thursday if you need a seat indoors.|See menu|northlinestudio|A routine seating question fits the event and carries little risk.|Check the team calendar if the event is unfamiliar.|Workplace
Cedar Books|cedarbooks|Your pickup is ready|We’ve set aside a copy of The Quiet Coast at our West End branch.|Bring order number CB-109 to the counter by Saturday. Your order is paid in full.|Store hours|cedarbooks|Pickup uses an order number and needs no new payment.|Compare with your original reservation.|Shopping
Pixloop|pixloop|Your weekly highlights|Your photo album Morning Walks received 18 likes and two comments this week.|You can change these summaries in Notification settings.|View highlights|pixloop|The digest reports activity without offering a prize or asking for codes.|Review notifications inside the app.|Accounts
Metroloom|metroloom|Monthly pass activated|Your Zone 2 travel pass is active from December 15 through January 14.|Tap your usual transit card when boarding. Keep this receipt for your records.|Pass details|metroloom|The email confirms dates and explains how to use an existing card.|Check the dates in your travel wallet.|Payments
Pinevault|pine-vault|Card activity review|A $74.20 purchase at Elm Market is pending on your debit card.|Use the secure form to confirm your full card number and security code.|Review purchase|pinevault-review|The transaction amount adds credibility to a request for reusable card details.|Review pending purchases in your banking app.|Banking
Cloudnest|cloudnest-help|Reset requested from a new browser|A reset request came from a browser we haven’t seen before.|To cancel it, sign in with your current password through the recovery page.|Cancel reset|recover-cloud|The cancellation process steers you to a separate login site.|Visit account settings directly and check sessions.|Accounts
Parcelark|parcelarks|Update delivery preferences|The entrance code on file for shipment PL-028 was rejected.|Reserve another delivery slot with a refundable $2 card authorization.|Choose slot|slotdesk|A routine scheduling issue turns into an unexpected card charge.|Track the order from the retailer’s app.|Delivery
Northline Studio|northline-staff|Benefits enrollment review|We’ve migrated employee benefits to a new provider.|Open the attached enrollment tool and enable editing to load your records.|Benefits guide|northline-staff|A surprise file asks you to lower a document protection setting.|Check with HR before opening unexpected files.|Workplace|Enrollment.xlsm
Payfern|payfern-billing|Dispute opened for order 8102|A buyer reported an item as missing. We have paused the payout.|Verify your bank login on the resolution page to contest the claim.|View dispute|claims-payfern|A shipping dispute should require shipment evidence, not a bank login.|Find the dispute inside your merchant account.|Payments
Cedar Books|cedarbook|Credit for duplicate charge|A billing review identified a duplicate charge on your last order.|Select a card and provide its security code so we can return $18.40.|Accept credit|cedar-credit|A refund to the original payment method should not need a fresh security code.|Check your statement and contact the store separately.|Refunds
Skycrate|skycrate-track|Import duties outstanding|Shipment SC-481 is awaiting release at the regional depot.|Settle the duty using the personal payment handle shown on our fee page.|View duties|dutieshub|An individual payment handle is unusual for a courier’s import fees.|Verify charges through the courier’s published contact details.|Delivery
Pixloop|pixloop-team|Copyright appeal available|A rights holder has reported one of your recent uploads.|Submit the backup code from your security settings with your appeal.|Start appeal|pixloop-case|Backup codes grant account access and have no place in a copyright appeal.|Review reports in your creator dashboard.|Impersonation
Northline Studio|northline-office|Conference expenses|I’m preparing reimbursements for the autumn conference. Your payment is still pending.|Reply with a photo of both sides of your debit card for our records.|Expense policy|northline-office|Card photos expose payment details that expense teams do not need.|Use the normal expense portal.|Workplace
Oakframe|oakframe-pay|Invoice 4018 due Friday|The updated invoice for studio supplies is attached.|Please disregard our previous bank details and use the replacement account below.|Payment instructions|oakframe-pay|New payment instructions can redirect a genuine invoice to someone else.|Call your supplier on a previously saved number.|Invoices|Invoice-4018.pdf
Oakframe|oakframe|Invoice 3021 • studio supplies|Your order for 12 drawing pads was delivered to reception on Tuesday.|The attached invoice reflects your existing 30-day terms. No account details have changed.|Order history|oakframe|The supplies and terms can be checked against a purchase record.|Match the invoice to an approved order before payment.|Invoices|Invoice-3021.pdf
Northline Studio|northlinestudio|December salary slips|Payroll has published the December statements in the staff portal.|Choose Pay → Statements to download yours. Corrections go through the usual HR queue.|Portal guide|northlinestudio|Payroll directs you to an existing process without collecting details by email.|Use your saved portal shortcut.|Workplace
Payfern|payfern|Payout sent • PF-118|Your $126.50 payout was sent to the account ending in 4510.|Allow two working days for it to appear. You can follow its status in Transfers.|Transfer history|payfern|A masked account and time estimate give you details to check without paying a fee.|Confirm receipt in your own account.|Payments
Skycrate|skycrate|We missed you today|Our driver attempted delivery of SC-218 at 10:32 AM. A notice was left at your door.|We’ll try again tomorrow at no extra cost. You may also collect it at Elm Depot.|Delivery options|skycrate|The physical notice and free retry give independent ways to verify the delivery.|Compare the tracking code with your order.|Delivery
Pixloop|pixloop|Sign-in from a new tablet|Your account was accessed on a tablet at 8:26 AM near Brookfield.|If you don’t recognize it, open Settings → Devices to sign out of that session.|Device history|pixloop|A security alert can be genuine when it offers an in-app way to act.|Review your devices directly in the app.|Accounts
Juniper Shop|junipershop|Return processed • J832|We received your returned lamp and issued a $38.00 refund.|The credit will appear on your original payment method in 3–5 working days.|Return status|junipershop|The refund goes back automatically without new card information.|Confirm the return through your order history.|Refunds
Cloudnest|cloudnest|Your reset link|We received a request to reset your password. This link expires in 20 minutes.|If you didn’t request this, ignore the email. Your password won’t change.|Reset password|cloudnest|An expiring link limits access and there is no penalty for ignoring it.|Only proceed if you started the reset yourself.|Accounts
Willow Dental|willowdental|Your visit summary|Thanks for visiting our Garden Road clinic. Your care notes are ready.|Find the summary under Visits in your patient portal. For privacy, we don’t attach medical notes.|Portal help|willowdental|Private notes stay inside your regular patient portal.|Use your saved clinic address to read them.|Appointments
Filmpond|filmpond|Price change in February|The monthly price of your Basic plan will change from $6 to $7 on February 1.|Your next bill stays the same. To change plans, go to Membership in the app.|Compare plans|filmpond|Advance notice and an in-app option leave time to decide.|Verify pricing in the subscription menu.|Subscriptions
Pinevault|pinevault|Travel notice saved|Your travel notice for December 18–26 now covers two destinations.|Review or remove the notice under Cards → Travel in the mobile app.|Travel settings|pinevault|The dates can be checked and changes happen inside the banking app.|Review the notice directly if you did not submit it.|Banking
Northline Studio|northlinestudlo|Revised settlement for Oakframe|Mara approved the studio refurbishment balance this morning. The supplier is moving banks this quarter.|Please release the balance to the account on the amended sheet before our vendor record updates.|Settlement sheet|northlinestudlo|The request bypasses the approved supplier record. The sender uses an L in place of the i in studio.|Verify the destination with the supplier by phone before releasing funds.|Invoices|Settlement.pdf
Pinevault|pinevault.service|Device registration follow-up|Your previous phone is still listed as a trusted device after the mobile update.|Approve the sign-in prompt on your current phone to complete removal of the previous device.|Manage devices|pinevault.service|Approving a sign-in can give someone access even if the message calls it device removal.|Decline unfamiliar prompts and contact your bank.|Banking
Cloudnest|cloudnest|Shared folder access review|The workspace owner has moved the Design Archive to a managed folder.|Grant the migration assistant ongoing access to your mailbox to keep shared files available.|Review permissions|cloudnest.filesync|A folder transfer is a weak reason to grant lasting access to all your email.|Confirm the migration with your workspace owner.|Accounts
Payfern|payfem|Reconciliation for batch 204|Our settlement team matched all but one entry in yesterday’s merchant batch.|Send a small test transfer to the reconciliation account to link the remaining entry.|Reconcile batch|payfem|The letters rn look like m. A test payment still moves real money.|Raise a ticket from your merchant dashboard.|Payments
Skycrate|skycrate|Broker authorization • SC-602|Your consignment is eligible for consolidated clearance under our new broker agreement.|Authorize the broker to debit future handling charges from your card for this delivery.|Review mandate|skycrate.brokerdesk|One delivery is being used to obtain permission for repeated charges.|Confirm the broker and scope with the courier independently.|Delivery
Northline Studio|northlinestudio|Off-site planning • attendee list|I’m finalizing room assignments with the venue for our January off-site.|Please export the staff directory with personal numbers to the venue’s shared folder for matching.|Venue folder|northline.guestfiles|The venue is asking for personal data on the whole staff for a limited event.|Confirm the request with the organizer and share only necessary details.|Workplace
Pixloop|pixIoop|Creator partnership renewal|We’re carrying your creator status forward to the next campaign cycle.|Add our campaign reviewer as an account administrator for the duration of the assessment.|Review invitation|pixioop|Administrator rights allow much more than reviewing content. The lowercase L is replaced by a capital i.|Check partner roles in the app before granting access.|Impersonation
Oakframe|oakframe|Credit note CN-308|We applied the agreed discount to your December supply order. The remaining credit is ready for collection.|Sign the attached authorization assigning the credit to our settlement partner for onward payment.|Review credit|oakframe.payrouting|Assigning the credit changes who receives the money even though the message sounds routine.|Confirm the credit directly with your regular account manager.|Refunds|CN-308.pdf
Parcelark|parce1ark|Collection instructions • PL-709|The locker at Market Square is being serviced this afternoon. A driver can move your parcel to another bay.|Share the existing pickup code with the driver through the relocation page.|Select locker|parce1ark|The code could let someone collect your parcel. A digit 1 replaces the letter L.|Keep the code private and use the locker app.|Delivery
Filmpond|filmpond|Household membership update|We’re consolidating family profiles under a single billing owner at the next renewal.|Accept the pending ownership transfer to preserve viewing history for all profiles.|View household|filmpond.members-area|Transferring ownership hands control to another account. Keeping history is a pretext.|Review family members in the app and reject unknown transfers.|Accounts
Northline Studio|northlinestudio|Supplier change • approval pending|Oakframe submitted an amendment to its payment details for the next billing cycle.|Please keep the payment on hold until Finance completes the callback using our vendor directory.|Approval queue|northlinestudio|The sender preserves the independent callback step before changing a payment.|Keep the hold in place until the vendor is verified.|Invoices
Pinevault|pinevault|Device removed from your profile|The tablet ending in 71 was removed at 10:06 AM. Other trusted devices remain active.|If this change is unfamiliar, call the support number printed on your card.|Device guide|pinevault|You are referred to an independent contact you already possess.|Review devices in your app and call the bank if needed.|Banking
Cloudnest|cloudnest|Design Archive permissions|Your role in Design Archive has changed from editor to viewer at the owner’s request.|To request editing access again, open the folder in your workspace and choose Request access.|View folder|cloudnest|The change is limited to one folder and requires no broad account permissions.|Confirm unexpected changes with the folder owner.|Accounts
Payfern|payfern|Settlement adjustment • PF-431|A reversed sale reduced your next payout by $24.60. The adjustment appears in the December report.|Compare line 14 with the original transaction in Activity. No separate transfer is required.|Monthly report|payfern|The adjustment is traceable in existing records and requires no manual payment.|Check the transaction in the app before reconciling.|Payments
Skycrate|skycrate|Duty estimate • SC-509|Your seller prepaid the import deposit for this shipment. The enclosed estimate is for your records.|If the final amount changes, the seller will reconcile it against the original order.|Shipment history|skycrate|The estimate describes an existing arrangement and requests no outside payment.|Compare charges with the original checkout summary.|Delivery|Estimate-SC509.pdf
Northline Studio|northlinestudio|Year-end address check|We’re preparing annual tax statements for distribution next month.|Please check your mailing address in the staff portal by Friday. Do not send personal details by email.|HR handbook|northlinestudio|A deadline has a clear reason and sensitive data stays in the staff system.|Use your saved HR portal to check your details.|Workplace
Pixloop|pixloop|Partnership invitation received|Olive Lane has invited you to tag an upcoming post as a paid collaboration.|Review the terms in Creator Tools. The invitation expires on Friday and won’t change your account permissions.|Partnership terms|pixloop|An optional invitation can expire without giving anyone control of your profile.|Verify the partner before accepting a collaboration.|Impersonation
Oakframe|oakframe|Credit note CN-152|We recorded the return of three unopened ink packs against order 889.|The $46.20 credit will appear on your next statement. Keep the attached copy for reconciliation.|Account statement|oakframe|The credit stays on the existing account and references specific returned items.|Match the return to your records before opening a file.|Refunds|CN-152.pdf
Parcelark|parcelark|Locker collection extended|Maintenance at River Walk has extended your collection window by 24 hours.|Use your existing code at the locker. Our drivers will never ask you to share it.|Locker map|parcelark|The extension is automatic and the pickup code stays private.|Confirm the new deadline in the courier app.|Delivery
Filmpond|filmpond|Household invitation expired|The invitation you sent on December 8 expired before it was accepted.|Your plan is unchanged. You can send a new invitation under Household in the app.|Household settings|filmpond|No transfer or payment is needed to retain your current plan.|Review active profiles from your own account.|Accounts`;
export const bank = records.split("\n").map((line, id) => {
  const [
    brand,
    domain,
    subject,
    body,
    request,
    label,
    target,
    reason,
    action,
    category,
    file,
  ] = line.split("|");
  const official = brand.toLowerCase().replaceAll(" ", "") + ".example.com";
  const host = domain + ".example.com";
  const destination = target + ".example.com";
  const sender =
    ["updates", "team", "notice", "service", "hello", "support", "office"][
      id % 7
    ] +
    "@" +
    host;
  const url = destination + "/" + label.toLowerCase().replaceAll(" ", "-");
  const scam = id % 20 < 10;
  const clues = [
    host === official
      ? "The address matches " +
        official +
        ". A familiar sender alone cannot prove a message is safe."
      : "Compare " +
        host +
        " with the usual " +
        official +
        ". The name above the address can be copied.",
    reason,
    destination === official
      ? "The link points to the usual site. Links can be useful shortcuts, but you can also open the app yourself."
      : "The button leads to " +
        destination +
        ", outside the usual " +
        official +
        " address. Check the whole address before trusting a label.",
  ];
  return {
    id,
    level: levels[Math.floor(id / 20)],
    brand,
    subject,
    body,
    request,
    label,
    category,
    file,
    scam,
    sender,
    url,
    clues,
    action,
    official,
  };
});
export type Mail = (typeof bank)[number];
