# Google Integration Setup Guide

## Overview

Zoho CRM seamlessly integrates with Google services to help you stay connected and productive. By syncing your Google Contacts, Calendar, and Gmail with Zoho CRM, you can maintain consistent information across platforms, reduce manual data entry, and ensure your team always has access to the most up-to-date customer information.

This guide walks you through setting up three essential Google integrations for your Trace Restoration CRM system. Each integration is designed to work independently, so you can choose which services to connect based on your workflow needs.

**What You Can Sync:**
- **Google Contacts** - Keep your CRM contacts in sync with Google Contacts for seamless access across devices
- **Google Calendar** - Sync meetings and events between Zoho CRM and Google Calendar
- **Gmail** - Add leads and contacts directly from Gmail using the Chrome Extension

**Benefits:**
- Eliminate duplicate data entry across platforms
- Access CRM information directly from your Gmail inbox
- Automatically sync meetings and appointments
- Work from your preferred Google tools while keeping CRM updated
- Maintain consistent contact information across your organization

---

## Google Contacts Sync


The Google Contacts synchronization feature allows you to keep contact information consistent between Zoho CRM and Google Contacts. You can configure automatic daily syncs with flexible options for one-way or two-way synchronization.

![Google Contacts Sync Interface](/google_integration_screenshots/contacts_sync.webp)

### Getting Started

Before setting up contact sync, you should understand the three synchronization options available:

**Two-Way Sync** - Changes made in either Zoho CRM or Google Contacts are synchronized in both directions. This is ideal when your team uses both platforms regularly.

**One-Way: Zoho CRM to Google Contacts** - Updates flow only from CRM to Google. Use this when CRM is your primary source of truth and you want Google Contacts to mirror your CRM data.

**One-Way: Google Contacts to Zoho CRM** - Updates flow only from Google to CRM. Use this when you're primarily adding contacts through Google and want them automatically imported to CRM.

### Step-by-Step Setup Instructions

**Step 1: Navigate to Google Integration Settings**

1. Log in to your Zoho CRM account
2. Click the **Setup** icon (gear icon) in the top-right corner
3. In the left sidebar, go to **Marketplace** > **Google** > **Contacts**
4. You'll see the Contacts Synchronization page

![Zoho CRM Contacts Help Page](/google_integration_screenshots/contacts_help.webp)

**Step 2: Authenticate Your Google Account**

1. If this is your first time setting up Google integration, click **Authenticate** or **Connect Google Account**
2. A new window will open asking you to sign in to your Google account
3. Select the Google account you want to sync with Zoho CRM
4. Review the permissions requested and click **Allow** to grant Zoho CRM access to your Google Contacts
5. You'll be redirected back to Zoho CRM

**Step 3: Configure Sync Settings**

1. **Choose Google Contact List** - Select which Google contact group you want to sync from the dropdown menu (typically "My Contacts" or "All Contacts")

2. **Choose Zoho CRM Contacts View** - Select which CRM contact view to sync. You can choose "All Contacts" or a specific filtered view

3. **Select Sync Option** - Choose one of the three sync options:
   - Two-Way Sync
   - One-Way: Zoho CRM Contacts to Google Contacts
   - One-Way: Google Contacts to Zoho CRM Contacts

![Contacts Sync Options](/google_integration_screenshots/contacts_sync_options.png)

4. **Set Conflict Resolution** (for Two-Way Sync only) - If the same contact is modified in both systems, choose which one takes priority:
   - Zoho CRM contact will overwrite the Google contact
   - Google contact will overwrite the Zoho CRM contact

![Conflict Resolution Settings](/google_integration_screenshots/contacts_conflict_resolution.png)

5. **Choose Synchronization Frequency** - Select how often the sync should run:
   - Daily (recommended for most users)
   - Weekly
   - Manual only

**Step 4: Map Fields**

Field mapping determines how information transfers between systems. Zoho CRM provides default field mappings, but you can customize them:

1. Review the default field mappings displayed on the screen
2. Common mappings include:
   - First Name ↔ First Name
   - Last Name ↔ Last Name
   - Email ↔ Email
   - Phone ↔ Phone
   - Company ↔ Company

3. Click **Map More Fields** to add additional custom field mappings if needed
4. Select the Zoho CRM field on the left and the corresponding Google Contact field on the right

**Step 5: Save and Activate**

1. Review all your settings carefully
2. Click **Save** to activate the synchronization
3. The first sync will begin automatically based on your frequency settings
4. You'll see a confirmation message with the sync status

### Understanding Sync Status

Once configured, the Contacts Synchronization page displays important information:

- **Sync Account** - The Google account currently connected
- **Module Name** - The CRM module being synced (Account Contacts)
- **Sync Options** - Your selected sync direction
- **Frequency** - How often syncs occur
- **Sync Status** - Active or Inactive
- **Last Sync** - Date and time of the most recent sync
- **Next Sync** - When the next automatic sync is scheduled

### Important Notes and Limitations

**Synchronization Limits:**
- **First Sync:** Maximum 25,000 contacts can be synchronized
- **Subsequent Syncs (Google to CRM):** Maximum 5,000 contacts per sync
- **Subsequent Syncs (CRM to Google):** Maximum 1,000 contacts per sync

**Duplicate Detection:**
- The system uses the **Email** field to identify duplicate contacts
- In Zoho CRM, the primary email field is checked
- In Google Contacts, the "Email (Work)" field is checked
- If the email field is empty, duplicate contacts may be created with each sync

**Best Practices:**
- Always ensure contacts have email addresses to prevent duplicates
- Start with a smaller contact list to test your sync settings
- Use filtered views in CRM to sync only specific contact groups
- Monitor the first few syncs to ensure field mappings are correct
- If you disable and re-enable sync, duplicate records may be created

**Sync Timing:**
- The synchronization process may take several minutes depending on the number of contacts
- Check the "Last Sync Time" on the Contacts Synchronization page to confirm completion
- Based on your role and access privileges, only contacts you have permission to view will be synchronized

### Managing Your Sync

**To Sync Another Module:**
If you want to sync additional contact modules or lists, click the **Sync Another Module** button and repeat the setup process.

**To Modify Sync Settings:**
1. Return to **Setup** > **Marketplace** > **Google** > **Contacts**
2. Update your settings as needed
3. Click **Save** to apply changes

**To Disable Sync:**
1. Go to **Setup** > **Marketplace** > **Google** > **Contacts**
2. Click the **Disable** button
3. Confirm that you want to stop synchronization
4. Note: Existing synced contacts will remain in both systems; only future syncs will stop

**To Revoke Google Authentication:**
If you need to disconnect your Google account entirely, visit [https://accounts.google.com/](https://accounts.google.com/) and remove Zoho CRM from your connected apps.

---

## Google Calendar Sync


Google Calendar synchronization keeps your CRM meetings and events in sync with your Google Calendar. You can view and manage all your appointments from either platform, and changes are automatically reflected in both locations.

![Google Calendar Sync Interface](/google_integration_screenshots/calendar_sync.webp)

### Understanding Calendar Sync Options

**Two-Way Sync** - Events created or modified in either Zoho CRM Calendar or Google Calendar are synchronized bidirectionally. This is the most popular option for teams that use both calendars actively.

**One-Way: Zoho CRM Calendar to Google Calendar** - Events flow only from CRM to Google. Use this when CRM is where you schedule all business meetings and you want them to appear in Google Calendar for easy mobile access.

**One-Way: Google Calendar to Zoho CRM Calendar** - Events flow only from Google to CRM. Use this when you schedule meetings in Google Calendar and want them automatically logged in CRM.

**Unavailability Sync** - This optional feature blocks time in your Zoho CRM calendar based on meetings scheduled in selected Google calendars. This prevents scheduling conflicts by marking you as unavailable in CRM when you have personal or other commitments in Google Calendar.

### Step-by-Step Setup Instructions

**Step 1: Access Calendar Integration**

1. Log in to your Zoho CRM account
2. Click the **Setup** icon (gear icon) in the top-right corner
3. Navigate to **Marketplace** > **Google**
4. Click on the **Calendar** tab

![Zoho CRM Calendar Help Page](/google_integration_screenshots/calendar_help.webp)

**Step 2: Authenticate Google Calendar**

1. Click **Authenticate Google Calendar** button

![Authenticate Google Calendar Button](/google_integration_screenshots/calendar_auth_button.png)

2. A new browser tab will open with Google's sign-in page
3. Log into the Google account you want to sync
4. Review the permissions requested by Zoho CRM
5. Click **Allow** to grant necessary permissions
6. The tab will close and you'll return to Zoho CRM

**Step 3: Configure Calendar Sync**

A Calendar Sync Configuration popup will appear with the following options:

![Calendar Sync Configuration](/google_integration_screenshots/calendar_sync_config.png)

1. **Select Sync Calendar** - Choose which Google calendar to sync from the dropdown list
   - Only calendars where you have Read and Write permissions will be listed
   - Typically you'll select your primary calendar

2. **Choose Sync Option** - Select your preferred sync direction:
   - Two-Way Sync (recommended for most users)
   - One-Way: Zoho CRM Calendar to Google Calendar
   - One-Way: Google Calendar to Zoho CRM Calendar

3. **Automatically Block Time (Optional)** - Toggle this option ON if you want to prevent scheduling conflicts
   - When enabled, you can select up to 5 Google calendars
   - Meetings in these selected calendars will mark you as unavailable in Zoho CRM
   - This is useful for blocking out personal appointments, vacation time, or meetings from other work calendars

4. **Select Calendars for Unavailability Sync** (if enabled above):
   - Use the multi-select dropdown to choose up to 5 calendars
   - Common choices include: Personal calendar, Family calendar, Other work calendars

**Step 4: Save Configuration**

1. Review all your settings
2. Click **Save** to activate calendar synchronization
3. The initial sync will begin immediately

### How Calendar Sync Works

**Field Mapping:**

When events sync between systems, the following fields are transferred:

| Zoho CRM Field | Google Calendar Field |
|----------------|----------------------|
| Subject | Title |
| Start date time / End date time | Start / End |
| Venue | Where |
| Description | Description |
| Add Invitees | Add guests |

**Sync Behavior:**

- **Events added in Zoho CRM** are synchronized to Google Calendar instantly
- **Events added in Google Calendar** are synchronized to Zoho CRM every few minutes
- Events from Google Calendar appear in the **All Events** list view in Zoho CRM
- Events with no title in Google Calendar will be added to CRM with the subject "**Not Provided**"

**Important Sync Limitations:**

⚠️ **Reminders Do NOT Sync** - You must set reminders separately in each platform. If you set a reminder in CRM, it will not appear in Google Calendar and vice versa.

⚠️ **Recurring Events NOT Supported** - Recurring or repeating events are not synchronized between systems. Each occurrence must be created as a separate event.

⚠️ **"Free" Events Not Synced** - Events marked as "Free" in Google Calendar are not synchronized to Zoho CRM. Only events marked as "Busy" or with other availability statuses are included.

### Understanding Sync Limits

**First Sync:**
- Maximum 5,000 calendar events are synchronized
- Only events from the past 3 months are included in the initial sync

**Subsequent Syncs:**
- Maximum 500 events are synchronized per sync
- Syncs occur automatically every few minutes for Google Calendar changes
- CRM changes sync instantly to Google Calendar

### Managing Calendar Sync

**Viewing Sync Status:**

On the Calendar Synchronization page, you'll see:
- **Google Account** - The connected Google account email
- **Calendar** - Which Google calendar is synced
- **Sync Options** - Your selected sync direction
- **Sync Status** - Active or Disabled

**Managing Unavailability Sync:**

The unavailability sync section shows:
- **Google Account** - The account being monitored
- **Sync Status** - Disabled or Active
- **Selected Calendars** - Which calendars are blocking time in CRM

**To Modify Settings:**
1. Go to **Setup** > **Marketplace** > **Google** > **Calendar**
2. Click the **Manage** button
3. Update your sync options or calendar selections
4. Click **Save**

**To Disable Calendar Sync:**
1. Navigate to **Setup** > **Marketplace** > **Google** > **Calendar**
2. Click the **Disable** button
3. Confirm you want to stop synchronization
4. Note: If you re-enable sync later, duplicate events may be created

**Important Note About Duplicates:**
If you delete the sync configuration and later re-enable it, duplicate events will be created in both systems. For two-way sync, duplicates appear in both Zoho CRM and Google Calendar.

**Unavailability Sync Behavior:**
- When unavailability sync is deactivated, all unavailable time slots previously synced to CRM are automatically deleted
- No duplicate records are created when you re-enable unavailability sync
- Deleting an unavailable slot in CRM does not affect the original event in Google Calendar

### Best Practices

- **Set reminders in your preferred platform** - Since reminders don't sync, choose where you want to receive notifications and set them there
- **Avoid recurring events** - Create individual events instead of recurring series for better sync reliability
- **Use unavailability sync wisely** - Select only the most important calendars to avoid over-blocking your CRM availability
- **Monitor the first few syncs** - Check that events are appearing correctly in both systems after initial setup
- **Mark events appropriately** - Remember that "Free" events won't sync, so mark business events as "Busy"

---

## Gmail Chrome Extension


The Zoho CRM for Gmail Chrome Extension brings CRM functionality directly into your Gmail inbox. You can add leads and contacts, view CRM records, log activities, and associate emails with CRM records—all without leaving Gmail.

![Chrome Extension Store Page](/google_integration_screenshots/chrome_extension.webp)

### Extension Features

**Create Leads and Contacts**
- Add new leads or contacts directly from emails you receive
- Email information is automatically populated into CRM fields
- Save time by eliminating manual data entry

**View CRM Records**
- See complete CRM information for email senders
- Access contact details, account information, and interaction history
- View related opportunities and deals

**Associate Emails**
- Link emails to existing leads or contacts in CRM
- Build a complete communication history
- Multiple emails can be associated with a single record

**Update Information**
- Modify contact details directly from Gmail
- Update phone numbers, addresses, and other fields
- Changes sync immediately to CRM

**Log Activities**
- Add tasks, calls, and notes from Gmail
- Schedule follow-up activities
- Keep your CRM activity timeline current

### Installation Instructions

The extension can be installed individually by any user, or domain-wide by a Google Workspace administrator.

![Gmail Add-on Configuration Help](/google_integration_screenshots/gmail_addon_help.webp)

**Individual Installation (Recommended for Most Users):**

**Step 1: Access Gmail Add-ons**
1. Open Gmail in your Chrome browser
2. Log in to your Gmail account
3. Look at the right sidebar of your Gmail interface
4. Click the **+ (plus icon)** or **Get Add-ons** button at the bottom of the right panel

**Step 2: Find Zoho CRM Extension**
1. The Google Workspace Marketplace will open
2. In the search box, type: **Zoho CRM for Gmail**
3. Press Enter to search

**Step 3: Install the Extension**
1. Click on **Zoho CRM for Gmail** from the search results
2. Click the **Install** button (or **Individual Install** if both options are shown)
3. Click **Continue** when prompted

**Step 4: Grant Permissions**
1. A consent screen will appear showing the permissions needed
2. Scroll down and review the terms and conditions
3. Check the box to accept the terms
4. Click **Allow** to grant permissions

**Step 5: Complete Installation**
1. You'll see an "Installation Success" message
2. Click **Done**
3. The Zoho CRM icon will now appear in your Gmail right sidebar
4. You may need to refresh your Gmail page to see the icon

**Domain Installation (For Google Workspace Administrators Only):**

If you're a Google Workspace administrator and want to install the extension for your entire organization:

1. Follow Steps 1-2 above
2. In Step 3, select **Domain Install** instead of Individual
3. Complete the permission and installation steps
4. The extension will be automatically available to all users in your domain

### Using the Extension

**First-Time Setup:**

1. Click the Zoho CRM icon in your Gmail right sidebar
2. If you're not logged into Zoho CRM, you'll be prompted to sign in
3. Enter your Zoho CRM credentials
4. Grant the necessary permissions
5. The extension is now ready to use

**Adding a Lead or Contact from an Email:**

1. Open an email in Gmail
2. Click the **Comments** icon at the top right corner of the email thread
3. Select the **Extensions** tab
4. Select the **Zoho CRM** app from the eWidgets list
5. Select the email address you want to add from the dropdown
6. Choose whether to add as a **Lead** or **Contact**:
   - **Lead** - For new prospects who haven't been qualified yet
   - **Contact** - For established customers or qualified contacts

7. The extension will auto-populate fields from the email:
   - Name (from email sender)
   - Email address
   - Company (if available in email signature)

8. Fill in the basic details and any additional required fields
9. Click **Save** to create the record in CRM
10. This email address will now be added as a lead or contact in Zoho CRM

![Add Contact or Lead from Email](/google_integration_screenshots/chrome_ext_add_contact.jpg)

**Adding an Activity for a Contact or Lead:**

You can add tasks, or schedule meetings and calls from the Activities section.

1. Click the **Comments** icon at the top right corner of the email thread
2. Select the **Extensions** tab
3. Select the **Zoho CRM** app from the eWidgets list
4. Select the email address you want to add the activity for from the dropdown
5. Click on the **Activities** tab
6. Choose if you want to create a task or schedule a meeting or call
7. Fill in the details (title, description, due date, priority, etc.)
8. Click **Save**
9. Activity will now be added for this contact or lead in Zoho CRM

![Add Activity for Contact or Lead](/google_integration_screenshots/chrome_ext_add_activity.jpg)

**Viewing Existing CRM Records:**

1. Open an email from someone already in your CRM
2. Click the **Comments** icon and select the **Extensions** tab
3. Select the **Zoho CRM** app
4. The extension will automatically detect if the sender exists in CRM
5. You'll see their CRM record information displayed:
   - Contact/Lead details
   - Account information
   - Recent activities
   - Related opportunities

6. Click **View in CRM** to open the full record in a new tab

**Sending Email to a Contact or Lead:**

You can send your email templates saved in Zoho CRM to a contact or lead directly from Gmail.

1. Click the **Comments** icon at the top right corner of the email thread
2. Select the **Extensions** tab
3. Select the **Zoho CRM** app from the eWidgets list
4. Select the email address you want to send email to from the dropdown
5. Click **Send Email** and click **Select Template**
6. Choose from the templates listed in your Zoho CRM
7. Fill in the basic details (subject, additional content, attachments)
8. Click **Send**

![Send Email to Contact or Lead](/google_integration_screenshots/chrome_ext_send_email.jpg)

**Associating Emails with CRM Records:**

1. Open the email you want to associate
2. Click the **Comments** icon and select the **Extensions** tab
3. Select the **Zoho CRM** app
4. If the sender is in CRM, their record will be displayed
5. Click **Associate Email** or similar option
6. The email is now linked to that CRM record
7. View associated emails in the CRM record's Related List

**Important Notes:**
- An email can be associated with multiple leads or contacts
- Once associated, an email cannot be re-associated with a different contact
- Associated emails appear in the "Emails" related list in CRM

**Updating Contact Information:**

1. Open an email from a CRM contact
2. Click the **Comments** icon and select the **Extensions** tab
3. Select the **Zoho CRM** app to view their record
4. Click the **Edit** icon or button
5. Update any fields that need changes:
   - Phone numbers
   - Email addresses
   - Job titles
   - Addresses
   - Custom fields

6. Click **Save**
7. Changes are immediately reflected in Zoho CRM

**Extension Settings:**

Find the **settings** icon at the top right corner of the Zoho CRM eWidget. Here you can choose the organization for which you want to view Zoho CRM information. This is useful if you have access to multiple Zoho CRM organizations.

### Extension Compatibility

**Browser Support:**
- Google Chrome (recommended)
- Mozilla Firefox
- Safari
- Microsoft Edge (Chromium-based)

**Mobile Support:**
- The extension is compatible with the Gmail mobile app
- Features work on both iOS and Android devices
- Mobile interface is optimized for smaller screens

**Requirements:**
- Active Zoho CRM account
- Gmail or Google Workspace email account
- Chrome browser (for desktop installation)

### Managing the Extension

**To Access Extension Settings:**
1. Click the Zoho CRM icon in Gmail
2. Click the three-dot menu (More options)
3. Select **Settings** or **Preferences**
4. Adjust your preferences as needed

**To Uninstall (Individual):**
1. Click the Zoho CRM icon in Gmail
2. Click the three-dot menu icon
3. Select **Manage add-on**
4. In the Google Workspace Marketplace page, click **Uninstall**
5. Confirm the uninstallation

**To Uninstall (Domain):**
Only Google Workspace administrators can uninstall domain-wide installations:
1. Go to Google Workspace Admin Console
2. Navigate to Apps > Google Workspace Marketplace apps
3. Find Zoho CRM for Gmail
4. Click Uninstall

### Troubleshooting

**Extension Icon Not Appearing:**
- Refresh your Gmail page
- Clear browser cache and cookies
- Disable other extensions that might conflict
- Reinstall the extension

**Can't Log In to CRM:**
- Verify your Zoho CRM credentials
- Check if your organization uses single sign-on (SSO)
- Ensure you're logging into the correct CRM data center (US, EU, IN, AU, etc.)
- Contact your CRM administrator if you don't have login credentials

**Records Not Appearing:**
- Ensure you have permission to view the module in CRM
- Check your CRM role and profile permissions
- Verify the email address matches a record in CRM
- Try refreshing the extension

**Can't Create Leads/Contacts:**
- Verify you have Create permission for Leads/Contacts module
- Check that all required fields are filled
- Ensure the email address isn't already associated with another record
- Contact your CRM administrator about permissions

---

## Troubleshooting & Best Practices

### Common Issues and Solutions

**Sync Not Working:**
- **Check Authentication** - Ensure your Google account is still connected in Setup > Marketplace > Google
- **Verify Permissions** - Confirm you have the necessary CRM profile permissions for syncing
- **Review Sync Status** - Check if sync is Active or if there are error messages
- **Check Sync Limits** - Ensure you haven't exceeded the maximum number of records per sync
- **Re-authenticate** - Try disconnecting and reconnecting your Google account

**Duplicate Records:**
- **Use Email Addresses** - Always include email addresses in contacts to enable duplicate detection
- **Avoid Re-enabling Sync** - Don't disable and re-enable sync unless necessary, as this creates duplicates
- **Use Filtered Views** - Sync specific contact views rather than all contacts to maintain control
- **Clean Up First** - Remove duplicates from both systems before enabling sync

**Missing Events or Contacts:**
- **Check Sync Direction** - Verify you're using the correct one-way or two-way sync option
- **Review Field Mappings** - Ensure required fields are properly mapped
- **Verify Permissions** - Confirm you have access to view the records in both systems
- **Check Filters** - Make sure your CRM views and Google contact groups include the records
- **Wait for Sync** - Allow time for the sync to complete (check Last Sync Time)

**Calendar Conflicts:**
- **Enable Unavailability Sync** - Use this feature to prevent double-booking
- **Mark Events Correctly** - Remember "Free" events don't sync to CRM
- **Set Reminders Separately** - Reminders don't sync, so set them in your preferred platform
- **Avoid Recurring Events** - Create individual events instead of recurring series

### Best Practices for Google Integration

**Contact Sync Best Practices:**

1. **Start Small** - Begin by syncing a filtered view with a smaller number of contacts to test your setup
2. **Clean Your Data First** - Remove duplicate contacts from both systems before enabling sync
3. **Use Email Addresses** - Ensure all contacts have email addresses for proper duplicate detection
4. **Choose the Right Sync Direction** - Consider your workflow:
   - Two-way if both teams use both platforms equally
   - One-way from CRM if CRM is your source of truth
   - One-way to CRM if you're consolidating Google contacts into CRM
5. **Monitor Initial Syncs** - Check the first few syncs carefully to ensure field mappings are correct
6. **Document Your Setup** - Keep notes on which views are synced and which conflict resolution you chose

**Calendar Sync Best Practices:**

1. **Use Two-Way Sync** - This is most flexible for teams that work across platforms
2. **Enable Unavailability Sync** - Prevent scheduling conflicts by syncing your personal calendar
3. **Set Reminders in One Place** - Choose either CRM or Google Calendar for all reminders
4. **Avoid Recurring Events** - Create individual events for better sync reliability
5. **Mark Business Events as Busy** - Don't use "Free" status for events you want to sync
6. **Include Event Details** - Add venue, description, and invitees for complete information transfer
7. **Sync Your Primary Calendar** - Choose the calendar you use most frequently

**Gmail Extension Best Practices:**

1. **Add Contacts Immediately** - When you receive an email from a new prospect, add them to CRM right away
2. **Associate Important Emails** - Link key emails to CRM records to build complete communication history
3. **Update Information as You Go** - When you notice outdated contact info, update it directly from Gmail
4. **Log Follow-up Activities** - Create tasks and schedule calls while the email is fresh
5. **Use Consistent Data** - Follow your team's conventions for lead sources, contact types, etc.
6. **Check Before Creating** - Verify the contact doesn't already exist before adding a new record

**Security Best Practices:**

1. **Review Permissions Regularly** - Periodically check which Google accounts are connected to CRM
2. **Use Strong Passwords** - Ensure both your Google and Zoho CRM accounts have strong, unique passwords
3. **Enable Two-Factor Authentication** - Add an extra layer of security to both accounts
4. **Limit Domain Installs** - Only administrators should install extensions domain-wide
5. **Revoke Unused Connections** - If you stop using an integration, revoke the authentication
6. **Monitor Sync Activity** - Regularly check sync logs for any unusual activity

**Team Coordination:**

1. **Establish Sync Policies** - Decide as a team which sync options to use and document them
2. **Train All Users** - Ensure everyone understands how syncing works and what to expect
3. **Designate an Administrator** - Have one person responsible for managing Google integrations
4. **Communicate Changes** - Notify the team before changing sync settings
5. **Create Guidelines** - Document when to use leads vs. contacts, how to handle duplicates, etc.

### When to Use Each Sync Option

**Use Two-Way Sync When:**
- Your team actively uses both platforms
- You want maximum flexibility
- Different team members prefer different tools
- You need changes to flow in both directions

**Use One-Way Sync (CRM to Google) When:**
- CRM is your primary database
- You want Google Contacts to mirror CRM
- You're concerned about data quality and want CRM as the source of truth
- You have users with View-only permissions who should see but not modify contacts

**Use One-Way Sync (Google to CRM) When:**
- You're migrating from Google Contacts to CRM
- Your team primarily adds contacts through Google
- You want to consolidate multiple Google contact lists into CRM
- You're using Google as a collection point for new leads

**Use Manual Sync Only When:**
- You want complete control over when syncs occur
- You're testing sync settings
- You have a small number of contacts and prefer to sync on-demand
- You're concerned about sync limits and want to manage timing carefully

### Getting Help

If you encounter issues that you can't resolve:

1. **Check Zoho CRM Help Documentation** - Visit [https://help.zoho.com/portal/en/kb/crm](https://help.zoho.com/portal/en/kb/crm)
2. **Contact Your CRM Administrator** - They may need to adjust permissions or settings
3. **Use the 24/7 CRM Support** - Click the "Get Support" link in the navigation menu
4. **Review Sync Logs** - Check for error messages in the sync status pages
5. **Test with a Small Dataset** - Try syncing a single contact or event to isolate the issue

---

## Quick Reference

### Google Contacts Sync
- **Setup Path:** Setup > Marketplace > Google > Contacts
- **Direct Link:** [https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-contacts-crm-integration](https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-contacts-crm-integration)
- **Sync Frequency:** Daily, Weekly, or Manual
- **First Sync Limit:** 25,000 contacts
- **Ongoing Sync Limit:** 5,000 (Google to CRM) or 1,000 (CRM to Google)
- **Duplicate Detection:** Based on Email field
- **Key Feature:** Field mapping customization

### Google Calendar Sync
- **Setup Path:** Setup > Marketplace > Google > Calendar
- **Direct Link:** [https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-calendar-crm-integration](https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-calendar-crm-integration)
- **Sync Frequency:** Automatic (every few minutes from Google, instant from CRM)
- **First Sync Limit:** 5,000 events (past 3 months)
- **Ongoing Sync Limit:** 500 events
- **Important:** Reminders don't sync, recurring events not supported
- **Key Feature:** Unavailability sync (up to 5 calendars)

### Gmail Chrome Extension
- **Installation:** Gmail > Get Add-ons > Search "Zoho CRM for Gmail"
- **Direct Link:** [https://chromewebstore.google.com/detail/zoho-crm-for-gmail/ojhlgnehlajjgpneocngnphjellkjgch?hl=en](https://chromewebstore.google.com/detail/zoho-crm-for-gmail/ojhlgnehlajjgpneocngnphjellkjgch?hl=en)
- **Compatibility:** Chrome, Firefox, Safari, Edge, Gmail mobile app
- **Key Features:** Add leads/contacts, view records, associate emails, update info
- **Uninstall:** Click extension icon > More > Manage add-on > Uninstall

### Support Resources
- **Zoho CRM Help:** [https://help.zoho.com/portal/en/kb/crm](https://help.zoho.com/portal/en/kb/crm)
- **24/7 CRM Support:** Click "Get Support" in navigation menu
- **Google Workspace Marketplace:** [https://workspace.google.com/marketplace](https://workspace.google.com/marketplace)
- **Chrome Web Store:** [https://chromewebstore.google.com](https://chromewebstore.google.com)
