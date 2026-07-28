# Marvin Documentation Index: Global Rules & Action Mapping

## Global Architecture Rule
> [!IMPORTANT]
> **Never use `print()` for logging or debugging.** Always use `marvin_actions/console_actions` to ensure logs are captured by the orchestrator.

## How to use this index
1. Find the module that covers what you need, using **Purpose** and **Keywords**.
2. Call it using the exact **Namespace** listed below. Never derive a namespace from the module
   file name — several do not match (`ai_actions` is called `ia.`, `s3_actions` is `aws.s3.`).
3. Open the file listed under **Doc** and read it before writing code — parameters, return
   variables and gotchas are documented there. Do not infer an action's arguments from its name.
4. If no module fits, say so. Never call an action that is not listed here.

---

## 1. Core Framework & Security

### marvin_actions/marvin_actions
* **Purpose:** Interact with the Marvin RPA framework itself — queue other processes, import and install Python modules.
* **Keywords:** `orchestration`, `execution-queue`, `import-module`, `install-module`, `pip`.
* **Namespace:** `marvin.`
* **Doc:** [actions/marvin_actions.md](actions/marvin_actions.md)

### marvin_actions/decorators_actions
* **Purpose:** Expose custom Python functions as native Marvin Actions via decorator.
* **Keywords:** `decorator`, `robotaction`, `custom-functions`, `framework-integration`.
* **Namespace:** `decorators.`
* **Doc:** [actions/decorators_actions.md](actions/decorators_actions.md)

### marvin_actions/config_actions
* **Purpose:** Manage script execution settings and environment variables.
* **Keywords:** `settings`, `environment`, `setup`, `runtime`.
* **Namespace:** `config.`
* **Doc:** [actions/config_actions.md](actions/config_actions.md)

### marvin_actions/console_actions
* **Purpose:** Official logging mechanism. Use this instead of standard output.
* **Keywords:** `logs`, `debugging`, `trace`, `terminal`.
* **Namespace:** `console.`
* **Doc:** [actions/console_actions.md](actions/console_actions.md)

### marvin_actions/vault_actions
* **Purpose:** Secure interaction with Windows Credential Manager to retrieve sensitive data.
* **Keywords:** `passwords`, `secrets`, `credentials`, `authentication`, `security`.
* **Namespace:** `vault.`
* **Doc:** [actions/vault_actions.md](actions/vault_actions.md)

### marvin_actions/helper_actions
* **Purpose:** General utility functions to streamline script logic, including process variables.
* **Keywords:** `logic`, `formatting`, `tools`, `shortcuts`, `process-variables`, `set_process_var`.
* **Namespace:** `helper.`
* **Doc:** [actions/helper_actions.md](actions/helper_actions.md)

### marvin_actions/prompt_actions
* **Purpose:** User-facing UI elements for manual input or confirmation.
* **Keywords:** `input`, `alerts`, `dialog`, `manual-trigger`, `messages`.
* **Namespace:** `prompt.`
* **Doc:** [actions/prompt_actions.md](actions/prompt_actions.md)

### marvin_actions/timer_actions
* **Purpose:** Manage execution delays and time-based logic.
* **Keywords:** `sleep`, `wait`, `timeout`, `duration`.
* **Namespace:** `timer.`
* **Doc:** [actions/timer_actions.md](actions/timer_actions.md)

### marvin_actions/md5_actions
* **Purpose:** File integrity verification and change tracking.
* **Keywords:** `checksum`, `hashing`, `security-validation`, `integrity`.
* **Namespace:** `md5.`
* **Doc:** [actions/md5_actions.md](actions/md5_actions.md)

---

## 2. OS & Browser Automation

### marvin_actions/windows_actions
* **Purpose:** Native interaction with Windows desktop applications and elements.
* **Keywords:** `desktop`, `desktop-apps`, `windows-gui`, `process`.
* **Namespace:** `windows.`
* **Doc:** [actions/windows_actions.md](actions/windows_actions.md)

### marvin_actions/chrome_actions
* **Purpose:** Focused automation for Google Chrome browser sessions.
* **Keywords:** `web-browser`, `navigation`, `chrome-extension`, `web-scraping`.
* **Namespace:** `chrome.`
* **Doc:** [actions/chrome_actions.md](actions/chrome_actions.md)

### marvin_actions/screen_actions
* **Purpose:** Computer vision-based interactions (image recognition/screenshots).
* **Keywords:** `OCR`, `image-search`, `visual-anchor`, `screenshot`, `wait-for-image`.
* **Namespace:** `screen.`
* **Doc:** [actions/screen_actions.md](actions/screen_actions.md)

### marvin_actions/keyboard_actions
* **Purpose:** Low-level keyboard input simulation.
* **Keywords:** `typing`, `hotkeys`, `shortcuts`, `text-entry`.
* **Namespace:** `keyboard.`
* **Doc:** [actions/keyboard_actions.md](actions/keyboard_actions.md)

### marvin_actions/mouse_actions
* **Purpose:** Low-level mouse movement and click simulation.
* **Keywords:** `clicks`, `drag-and-drop`, `cursor`, `coordinates`.
* **Namespace:** `mouse.`
* **Doc:** [actions/mouse_actions.md](actions/mouse_actions.md)

---

## 3. ERP, CRM & Enterprise Logic

### marvin_actions/sap_actions
* **Purpose:** Navigation and automation within the standard SAP GUI.
* **Keywords:** `SAP-ECC`, `SAP-HANA`, `ERP-navigation`, `transaction-codes`.
* **Namespace:** `sap.`
* **Doc:** [actions/sap_actions.md](actions/sap_actions.md)

### marvin_actions/b1_actions
* **Purpose:** Specialized interaction with SAP Business One Service Layer.
* **Keywords:** `SAP-B1`, `Service-Layer`, `currency-rates`, `authentication`, `business-objects`.
* **Namespace:** `b1.`
* **Doc:** [actions/b1_actions.md](actions/b1_actions.md)

### marvin_actions/salesforce_actions
* **Purpose:** Native API integration for Salesforce CRM operations.
* **Keywords:** `CRM`, `Salesforce-API`, `lead-management`, `objects`.
* **Namespace:** `salesforce.`
* **Doc:** [actions/salesforce_actions.md](actions/salesforce_actions.md)

### marvin_actions/pipedrive_actions
* **Purpose:** Integration with Pipedrive CRM for deal and contact management.
* **Keywords:** `CRM`, `deals`, `pipeline`, `sales-funnel`.
* **Namespace:** `pipedrive.`
* **Doc:** [actions/pipedrive_actions.md](actions/pipedrive_actions.md)

### marvin_actions/zendesk_actions
* **Purpose:** Ticketing and customer support resource management via API.
* **Keywords:** `support`, `tickets`, `helpdesk`, `customer-service`.
* **Namespace:** `zendesk.`
* **Doc:** [actions/zendesk_actions.md](actions/zendesk_actions.md)

---

## 4. Data, Databases & Protocols

### marvin_actions/api_actions
* **Purpose:** Standard REST API consumption.
* **Keywords:** `JSON`, `GET`, `POST`, `PUT`, `DELETE`, `headers`, `endpoints`.
* **Namespace:** `api.`
* **Doc:** [actions/api_actions.md](actions/api_actions.md)

### marvin_actions/webservice_actions
* **Purpose:** Legacy support for SOAP-based web services.
* **Keywords:** `XML`, `SOAP`, `WSDL`, `legacy-api`.
* **Namespace:** `webservice.`
* **Doc:** [actions/webservice_actions.md](actions/webservice_actions.md)

### marvin_actions/sqlserver_actions | mysql_actions | postgre_actions | oracle_actions
* **Purpose:** Direct database connectivity and query execution.
* **Keywords:** `SQL`, `tables`, `CRUD`, `database-connection`, `queries`.
* **Namespace:** `sqlserver.` · `mysql.` · `postgre.` · `oracle.`
* **Doc:** [actions/sqlserver_actions.md](actions/sqlserver_actions.md) · [actions/mysql_actions.md](actions/mysql_actions.md) · [actions/postgre_actions.md](actions/postgre_actions.md) · [actions/oracle_actions.md](actions/oracle_actions.md)

### marvin_actions/sftp_actions
* **Purpose:** Secure file transfer protocol operations.
* **Keywords:** `file-transfer`, `remote-server`, `SSH`, `upload`, `download`.
* **Namespace:** `sftp.`
* **Doc:** [actions/sftp_actions.md](actions/sftp_actions.md)

---

## 5. Files, Storage & Office Suite

### marvin_actions/file_actions | csv_actions | text_actions
* **Purpose:** Local filesystem manipulation and raw text/CSV processing.
* **Keywords:** `filesystem`, `move`, `delete`, `parsing`, `regex`.
* **Namespace:** `file.` · `csv.` · `text.`
* **Doc:** [actions/file_actions.md](actions/file_actions.md) · [actions/csv_actions.md](actions/csv_actions.md) · [actions/text_actions.md](actions/text_actions.md)

### marvin_actions/excel_actions | google_sheets_actions
* **Purpose:** Spreadsheet manipulation.
* **Keywords:** `cells`, `formulas`, `rows`, `columns`, `xlsx`, `sheets-api`.
* **Namespace:** `excel.` · `google.sheets.` — **two levels** for Google Sheets
* **Doc:** [actions/excel_actions.md](actions/excel_actions.md) · [actions/google_sheets_actions.md](actions/google_sheets_actions.md)

### marvin_actions/pdf_actions
* **Purpose:** Extraction and generation of PDF content.
* **Keywords:** `pdf-read`, `pdf-create`, `document-parsing`.
* **Namespace:** `pdf.`
* **Doc:** [actions/pdf_actions.md](actions/pdf_actions.md)

### marvin_actions/powerpoint_actions
* **Purpose:** Automation of slide creation and editing.
* **Keywords:** `pptx`, `slides`, `presentations`.
* **Namespace:** `powerpoint.`
* **Doc:** [actions/powerpoint_actions.md](actions/powerpoint_actions.md)

### marvin_actions/s3_actions | onedrive_actions
* **Purpose:** Cloud storage integration.
* **Keywords:** `AWS`, `bucket`, `cloud-files`, `Microsoft-Graph`, `storage`.
* **Namespace:** `aws.s3.` — **not** `s3.` · `onedrive.`
* **Doc:** [actions/s3_actions.md](actions/s3_actions.md) · [actions/onedrive_actions.md](actions/onedrive_actions.md)

---

## 6. Communication & Collaboration

> [!CAUTION]
> **Exclusive Rule:** Use `email_office_365_actions` if Azure App credentials are available. Only fall back to `outlook_actions` for local desktop client interaction.

### marvin_actions/email_office_365_actions
* **Purpose:** API-based email interaction via Azure/Microsoft 365.
* **Keywords:** `Azure-AD`, `OAuth`, `cloud-email`, `mailbox`.
* **Namespace:** `office365.` — **not** `email_office_365.`
* **Doc:** [actions/email_office_365_actions.md](actions/email_office_365_actions.md)

### marvin_actions/outlook_actions
* **Purpose:** Local Microsoft Outlook application automation.
* **Keywords:** `desktop-outlook`, `local-mail`, `MAPI`.
* **Namespace:** `outlook.`
* **Doc:** [actions/outlook_actions.md](actions/outlook_actions.md)

### marvin_actions/email_actions
* **Purpose:** Standard SMTP/IMAP protocol interaction.
* **Keywords:** `SMTP`, `IMAP`, `general-email`.
* **Namespace:** `email.`
* **Doc:** [actions/email_actions.md](actions/email_actions.md)

### marvin_actions/teams_actions
* **Purpose:** Automation of Microsoft Teams messaging and notifications.
* **Keywords:** `collaboration`, `chat`, `alerts`, `teams-channel`.
* **Namespace:** `teams.`
* **Doc:** [actions/teams_actions.md](actions/teams_actions.md)

---

## 7. Intelligent Services & Utilities

### marvin_actions/ai_actions
* **Purpose:** Integration with Large Language Models or AI engines.
* **Keywords:** `LLM`, `GPT`, `cognitive-services`, `automation-intelligence`.
* **Namespace:** `ia.` — **not** `ai.`
* **Doc:** [actions/ai_actions.md](actions/ai_actions.md)

### marvin_actions/cloud_vision_actions
* **Purpose:** High-level image analysis via Google Cloud.
* **Keywords:** `Vision-API`, `object-detection`, `advanced-OCR`.
* **Namespace:** `cloud_vision.`
* **Doc:** [actions/cloud_vision_actions.md](actions/cloud_vision_actions.md)

### marvin_actions/anticaptcha_actions
* **Purpose:** Bypass mechanism for CAPTCHA security challenges.
* **Keywords:** `solve`, `captcha`, `bypass`, `bot-detection`.
* **Namespace:** `anticaptcha.`
* **Doc:** [actions/anticaptcha_actions.md](actions/anticaptcha_actions.md)

### marvin_actions/date_actions
* **Purpose:** Specialized date formatting and time-delta calculations.
* **Keywords:** `datetime`, `formatting`, `calendar`, `timezone`.
* **Namespace:** `date.`
* **Doc:** [actions/date_actions.md](actions/date_actions.md)
