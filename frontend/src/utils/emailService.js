import emailjs from "@emailjs/browser";

// DEBUG CHECK: Browser console should print the Service ID
console.log("EmailJS Service ID Check:", import.meta.env.VITE_EMAILJS_SERVICE_ID);

export const sendNotification = async (claim, updatedStatus, adminRemark) => {
  try {
    const templateParams = {
      user_name: claim.claimantName || "Citizen",
      user_email: claim.email || claim.userEmail || "citizen@gov.in",
      claim_id: claim._id || claim.id || "N/A",
      status: updatedStatus || claim.status || "Pending",
      remark: adminRemark || "No official administrative remarks provided.",
      reply_to: "manishankar9in@gmail.com"
    };

    console.log("Sending params to EmailJS:", templateParams);

    const response = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    console.log("Email Notification Sent Successfully:", response);
    return { success: true, response };
  } catch (error) {
    console.error("Email Notification Synchronization FAILED:", error);
    return { success: false, error };
  }
};
