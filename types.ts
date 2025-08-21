// Complete TypeScript interfaces for Simplex API
// Auto-generated from OpenAPI specification with accurate nested types
// Based on actual FastAPI implementation
// Generated on 2025-08-21T07:55:49.782Z

// ===========================================
// API Endpoint Request/Response Interfaces
// ===========================================

// POST /agentic
// Run an AI agent to automate a task on the page.
export interface AgenticRequest {
  /** The task for the agent to perform. */
  task: string;
  /** Maximum number of steps the agent can take. */
  max_steps?: number;
  /** List of actions to exclude. */
  actions_to_exclude?: string[];
  /** Override fail state. */
  override_fail_state?: boolean;
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** JSON string of variables to use in the task. */
  variables?: string;
}
export interface AgenticResponse {
  /** Whether the agent task succeeded. */
  succeeded: boolean;
  /** The result of the agent task. */
  result?: AgentResult;
  /** Error message if the task failed. */
  error?: string;
}

// POST /capture_login_session
// Capture the login session data for later reuse.
export interface CaptureLoginSessionRequest {
  /** The ID of the session. */
  session_id: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface CaptureLoginSessionResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /click
// Clicks an element in the remote session.
export interface ClickRequest {
  /** A natural language description of the element to click. */
  element_description: string;
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface ClickResponse {
  /** Whether the click action succeeded */
  succeeded: boolean;
  /** Description of the element that was clicked (only present if succeeded is true) */
  element_clicked?: string;
  /** Error message if the click failed (only present if succeeded is false) */
  error?: string;
}

// POST /click_and_download
// Click an element that triggers a file download and return the downloaded file.
export interface ClickAndDownloadRequest {
  /** The ID of the session to connect to. */
  session_id: string;
  /** Description of the element to click on that triggers the file download. */
  element_description: string;
}
export interface ClickAndDownloadResponse {
  /** Whether the download succeeded. */
  succeeded: boolean;
  /** Name of the downloaded file. */
  filename: string;
  /** Base64 encoded file contents. */
  b64: string;
}

// POST /click_and_upload
// Clicks an element and uploads a file to it.
export interface ClickAndUploadRequest {
  /** The ID of the session to connect to. */
  session_id: string;
  /** Description of the element to click on that opens the operating system file upload dialog. */
  element_description: string;
  /** The file to upload. */
  file: File;
}
export interface ClickAndUploadResponse {
  /** Whether the upload succeeded. */
  succeeded: boolean;
}

// POST /close_session
// Closes a remote session.
export interface CloseSessionRequest {
  /** The ID of the session to connect to. */
  session_id: string;
}
export interface CloseSessionResponse {
  /** Indicates if the session was successfully closed. */
  succeeded?: boolean;
}

// POST /close_session_from_dashboard
// Close a session from the dashboard.
export interface CloseSessionFromDashboardRequest {
  /** The ID of the session to close. */
  session_id: string;
}
export interface CloseSessionFromDashboardResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /close_workflow_session
// Close a workflow session.
export interface CloseWorkflowSessionRequest {
  /** The workflow ID to close. */
  workflow_id: string;
}
export interface CloseWorkflowSessionResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /close_workflow_session_from_dashboard
// Close a workflow session from the dashboard.
export interface CloseWorkflowSessionFromDashboardRequest {
  /** The workflow ID to close. */
  workflow_id: string;
}
export interface CloseWorkflowSessionFromDashboardResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /create_login_session
// Creates a login session on the Simplex backend that you can open and login to in order to save your login data.
export interface CreateLoginSessionRequest {
  /** The URL of the website to capture the login session from. */
  url: string;
  /** Whether to use proxies to create the session. By default, proxies are used to help with session stability. If you're having trouble connecting to the website, you can try setting this to `false`. Not required. */
  proxies?: boolean;
}
export interface CreateLoginSessionResponse {
  /** Indicates if the login session was successfully created. */
  succeeded: boolean;
  /** The URL of the login session to visit and login to. */
  login_session_url?: string;
}

// POST /create_session
// Creates a remote session that the user can take actions on.
export interface CreateSessionRequest {
  /** Whether to use proxies to create the session. By default, proxies are used to help with session stability. If you're having trouble connecting to the website, you can try setting this to `false`. Not required. */
  proxies?: boolean;
}
export interface CreateSessionResponse {
  /** The ID of the session. This is used to identify the session in future requests. */
  session_id?: string;
  /** A link to the live view of the current session. This can be used for debugging and monitoring the session. */
  livestream_url?: string;
}

// POST /create_workflow_session
// Create a new workflow session.
export interface CreateWorkflowSessionRequest {
  /** The name of the workflow. */
  workflow_name: string;
  /** Whether to use proxies. */
  proxies?: boolean;
  /** JSON string containing session data. */
  session_data?: string;
  /** Timeout in seconds. */
  timeout?: number;
  /** Webhook URL to notify on workflow events. */
  webhook_url?: string;
  /** JSON string containing metadata. */
  metadata?: string;
}
export interface CreateWorkflowSessionResponse {
  /** The session ID. */
  session_id: string;
  /** The workflow ID. */
  workflow_id: string;
  /** URL to view the live session. */
  livestream_url?: string;
  /** CDP connection URL. */
  connect_url?: string;
  /** VNC connection URL. */
  vnc_url?: string;
}

// POST /create_workflow_session_from_dashboard
// Create a new workflow session from the dashboard.
export interface CreateWorkflowSessionFromDashboardRequest {
  /** The name of the workflow. */
  workflow_name: string;
  /** Whether to use proxies. */
  proxies?: boolean;
  /** JSON string containing session data. */
  session_data?: string;
  /** Timeout in seconds. */
  timeout?: number;
}
export interface CreateWorkflowSessionFromDashboardResponse {
  /** The session ID. */
  session_id: string;
  /** The workflow ID. */
  workflow_id: string;
  /** URL to view the live session. */
  livestream_url?: string;
  /** CDP connection URL. */
  connect_url?: string;
  /** VNC connection URL. */
  vnc_url?: string;
}

// POST /delete_segment
// Delete a workflow segment.
export interface DeleteSegmentRequest {
  /** The name of the segment to delete. */
  segment_name: string;
  /** The workflow ID. */
  workflow_id: string;
}
export interface DeleteSegmentResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /delete_text
// Delete text in the currently focused input field.
export interface DeleteTextRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface DeleteTextResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /download_from_link
// Download a file from a direct link.
export interface DownloadFromLinkRequest {
  /** The ID of the session. */
  session_id: string;
  /** The URL to download from. */
  url: string;
  /** Timeout in seconds. */
  timeout?: number;
  /** Override fail state. */
  override_fail_state?: boolean;
}

// GET /download_session_replay/{session_id}
// Download the session replay video.
export interface DownloadSessionReplayRequest {
  /** The ID of the session. */
  session_id: string;
}

// POST /enqueue_actions
// Enqueue a list of actions to be executed in sequence.
export interface EnqueueActionsRequest {
  /** JSON string containing an array of actions to execute. */
  actions: string;
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface EnqueueActionsResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /enqueue_actions_status
// Get the status of enqueued actions.
export interface EnqueueActionsStatusRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface EnqueueActionsStatusResponse {
  /** Whether the request succeeded. */
  succeeded: boolean;
  /** Whether all actions have completed. */
  completed?: boolean;
  /** The currently executing action. */
  current_action?: string;
  /** Number of completed actions. */
  completed_actions?: number;
  /** Total number of actions. */
  total_actions?: number;
}

// POST /exists
// Checks if an element exists in the remote session.
export interface ExistsRequest {
  /** The ID of the session to connect to. */
  session_id: string;
  /** A natural language description of the element to check if it exists. */
  element_description: string;
}
export interface ExistsResponse {
  /** Whether the request succeeded */
  succeeded: boolean;
  /** Whether the element exists on the page */
  exists?: boolean;
  /** Explanation of why the element exists or doesn't exist */
  reasoning?: string;
  /** Error message if the request failed (only present if succeeded is false) */
  error?: string;
}

// GET /extract-text
// Extracts text from the page in the remote session based on a natural language description.
export interface ExtractTextRequest {
  element_description: string;
  session_id?: string;
}
export interface ExtractTextResponse {
  /** Whether the text extraction succeeded */
  succeeded: boolean;
  /** The extracted text (only present if succeeded is true) */
  text?: string;
  /** Error message if the extraction failed (only present if succeeded is false) */
  error?: string;
}

// POST /finish_segment
// Finish a workflow segment.
export interface FinishSegmentRequest {
  /** The workflow ID. */
  workflow_id: string;
}
export interface FinishSegmentResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /get_dialog_message
// Get the message from a dialog on the page.
export interface GetDialogMessageRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface GetDialogMessageResponse {
  /** Whether the request succeeded. */
  succeeded: boolean;
  /** The dialog message. */
  message?: string;
}

// POST /get_dropdown_options
// Get options from a dropdown element.
export interface GetDropdownOptionsRequest {
  /** A natural language description of the dropdown element. */
  element_description: string;
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface GetDropdownOptionsResponse {
  /** Whether the request succeeded. */
  succeeded: boolean;
  /** List of dropdown options. */
  options?: string[];
}

// POST /get_network_response
// Get network response data from the session.
export interface GetNetworkResponseRequest {
  /** The ID of the session. */
  session_id: string;
  /** URL pattern to match network requests. */
  url_pattern?: string;
}
export interface GetNetworkResponseResponse {
  /** Whether the request succeeded. */
  succeeded: boolean;
  /** Network response data. */
  responses?: NetworkResponseData[];
}

// POST /get_page_url
// Get the current page URL.
export interface GetPageUrlRequest {
  /** The ID of the session. */
  session_id: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface GetPageUrlResponse {
  /** Whether the action succeeded. */
  succeeded: boolean;
  /** The current page URL. */
  url?: string;
}

// GET /get_session_logs/{session_id}
// Get the session logs.
export interface GetSessionLogsRequest {
  /** The ID of the session. */
  session_id: string;
}
export interface GetSessionLogsResponse {
  /** The session logs. */
  logs?: SessionLog[];
}

// POST /get_session_store
// Get the session store data.
export interface GetSessionStoreRequest {
  /** The ID of the session. */
  session_id: string;
}
export interface GetSessionStoreResponse {
  /** Whether the request succeeded. */
  succeeded: boolean;
  /** The session store data. */
  session_store?: SessionStoreItem[];
}

// GET /get_session_video/{session_id}
// Get the session video.
export interface GetSessionVideoRequest {
  /** The ID of the session. */
  session_id: string;
}

// GET /get_session_video_from_link/{unique_code}
// Get session video from a share link.
export interface GetSessionVideoFromLinkRequest {
  /** The unique code from the share link. */
  unique_code: string;
}

// POST /get_viewing_url
// Get the VNC viewing URL for a session.
export interface GetViewingUrlRequest {
  /** The ID of the session. */
  session_id: string;
}
export interface GetViewingUrlResponse {
  /** The VNC URL for viewing the session. */
  vnc_url: string;
}

// POST /goto
// Navigates to a URL in the remote session.
export interface GotoRequest {
  /** The URL to navigate to. */
  url: string;
  /** The ID of the session to connect to. */
  session_id?: string;
}
export interface GotoResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /hover
// Hover over an element on the page.
export interface HoverRequest {
  /** A natural language description of the element to hover over. */
  element_description: string;
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface HoverResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /multi_agent
// Run multiple AI agents to collaborate on a task.
export interface MultiAgentRequest {
  /** The ID of the session. */
  session_id: string;
  /** The prompt for the task manager agent. */
  task_manager_prompt: string;
  /** JSON string containing the configuration for sub-agents. */
  sub_agents_config: string;
  /** Initial message to start the agents with. */
  initial_message?: string;
  /** JSON string of variables to use. */
  variables?: string;
}
export interface MultiAgentResponse {
  /** Whether the multi-agent task succeeded. */
  succeeded: boolean;
  /** The result of the multi-agent task. */
  result?: AgentResult;
  /** Error message if the task failed. */
  error?: string;
}

// POST /playwright/click
// Clicks an element in the remote session.
export interface PlaywrightClickRequest {
  /** The ID of the session to connect to. */
  session_id: string;
  /** The locator string to find the element. This is the same as the locator string you would use in Playwright. For example, if you want to run getByRole('button'), the locator would be 'button'. */
  locator: string;
  /** The type of locator being used. This is the same as the locator type you would use in Playwright. For example, if you want to run getByRole('button'), the locator type would be 'role'. */
  locator_type: 'role' | 'text' | 'label' | 'placeholder' | 'altText' | 'title' | 'testId' | 'css' | 'xpath' | 'id' | 'class';
  /** Optional index of the element to click when multiple matches exist */
  element_index?: number;
  /** Optional nth index for element selection if element_index is 'nth' */
  nth_index?: number;
  /** Optional flag for exact text matching */
  exact?: boolean;
  /** Optional JSON string containing additional locator options. Note, these will only apply if the locator_type is 'role'. */
  locator_options?: string;
}
export interface PlaywrightClickResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /press_enter
// Presses the enter key in the remote session.
export interface PressEnterRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface PressEnterResponse {
  /** Whether the press enter action succeeded */
  succeeded: boolean;
  /** Error message if the press enter failed (only present if succeeded is false) */
  error?: string;
}

// POST /press_tab
// Press the tab key in the remote session.
export interface PressTabRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface PressTabResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /reload
// Reload the current page.
export interface ReloadRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface ReloadResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /restart_capture_mode
// Restart capture mode for a session.
export interface RestartCaptureModeRequest {
  /** The ID of the session. */
  session_id?: string;
}
export interface RestartCaptureModeResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /restore_login_session
// Restores a previously captured login session with a session JSON.
export interface RestoreLoginSessionRequest {
  /** The ID of the session to connect to. */
  session_id: string;
  /** The session data to restore (as a JSON string). */
  session_data: string;
}
export interface RestoreLoginSessionResponse {
  /** Indicates if the session was successfully restored. */
  succeeded: boolean;
}

// GET /retrieve_generated_code/{session_id}
// Retrieve generated code for a session.
export interface RetrieveGeneratedCodeRequest {
  /** The ID of the session. */
  session_id: string;
}
export interface RetrieveGeneratedCodeResponse {
  /** The generated code. */
  code?: string;
}

// GET /retrieve_session_logs/{session_id}
// Retrieves the logs for a completed session.
export interface RetrieveSessionLogsRequest {
  /** The ID of the session to retrieve the logs for */
  session_id: string;
}
export interface RetrieveSessionLogsResponse {
  /** A JSON file of the logs for the session. This is a custom format that we use to capture the actions and state of the session -- talk to us if you need help parsing this. */
  logs?: string;
}

// GET /retrieve_session_replay/{session_id}
// Retrieves the replay recording data for a completed session.
export interface RetrieveSessionReplayRequest {
  /** The ID of the session to retrieve the recording for */
  session_id: string;
}
export interface RetrieveSessionReplayResponse {
  /** A mp4 file of the recording data for the session. */
  recording_data?: string;
}

// POST /run_workflow
// Run a saved workflow.
export interface RunWorkflowRequest {
  /** The URL to navigate to before running the workflow. */
  url?: string;
  /** The name of the workflow to run. */
  workflow_name?: string;
  /** JSON string containing metadata for the workflow. */
  metadata?: string;
}
export interface RunWorkflowResponse {
  /** Whether the workflow ran successfully. */
  succeeded: boolean;
  /** The session ID for the workflow. */
  session_id?: string;
  /** The workflow ID. */
  workflow_id?: string;
}

// POST /run_workflow_status
// Get the status of a running workflow.
export interface RunWorkflowStatusRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface RunWorkflowStatusResponse {
  /** Whether the request succeeded. */
  succeeded: boolean;
  /** Whether the workflow has completed. */
  completed?: boolean;
  /** Results from the workflow execution. */
  results?: WorkflowResult[];
  /** Total number of actions in the workflow. */
  total_actions?: number;
  /** The session ID. */
  session_id?: string;
  /** When the workflow completed. */
  completed_at?: string;
}

// POST /screenshot
// Take a screenshot of the current page.
export interface ScreenshotRequest {
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface ScreenshotResponse {
  /** Whether the screenshot was taken successfully. */
  succeeded: boolean;
  /** URL of the screenshot image. */
  screenshot_url?: string;
}

// POST /scroll
// Scrolls in the remote session.
export interface ScrollRequest {
  /** The amount of pixels to scroll. Positive values scroll down, negative values scroll up. */
  pixels: number;
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface ScrollResponse {
  /** Whether the scroll action succeeded */
  succeeded: boolean;
  /** Error message if the scroll failed (only present if succeeded is false) */
  error?: string;
}

// POST /scroll_to_element
// Scroll to a specific element on the page.
export interface ScrollToElementRequest {
  /** A natural language description of the element to scroll to. */
  element_description: string;
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface ScrollToElementResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /select_dropdown_option
// Select an option from a dropdown element.
export interface SelectDropdownOptionRequest {
  /** A natural language description of the option to select. */
  element_description: string;
  /** Optional ID of the session to connect to. */
  session_id?: string;
  /** Override fail state. */
  override_fail_state?: boolean;
}
export interface SelectDropdownOptionResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /set_dialog_settings
// Set dialog settings for accepting or dismissing dialogs.
export interface SetDialogSettingsRequest {
  /** Whether to accept or dismiss dialogs. */
  accept: boolean;
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface SetDialogSettingsResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /start_capture_mode
// Start capture mode for a session.
export interface StartCaptureModeRequest {
  /** The ID of the session. */
  session_id?: string;
}
export interface StartCaptureModeResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /start_segment
// Start a workflow segment.
export interface StartSegmentRequest {
  /** The workflow ID. */
  workflow_id: string;
  /** The name of the segment to start. */
  segment_name: string;
}
export interface StartSegmentResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /stop_capture_mode
// Stop capture mode for a session.
export interface StopCaptureModeRequest {
  /** The ID of the session. */
  session_id?: string;
}
export interface StopCaptureModeResponse {
  /** Indicates if the action succeeded. */
  succeeded?: boolean;
}

// POST /type
// Types text in the remote session.
export interface TypeRequest {
  /** The text to type on the page. */
  text: string;
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface TypeResponse {
  /** Whether the type action succeeded */
  succeeded: boolean;
  /** Error message if the type action failed (only present if succeeded is false) */
  error?: string;
}

// POST /wait
// Waits in the remote session.
export interface WaitRequest {
  /** The amount of milliseconds to wait. */
  milliseconds: number;
  /** Optional ID of the session to connect to. */
  session_id?: string;
}
export interface WaitResponse {
  /** Whether the wait action succeeded */
  succeeded: boolean;
  /** Error message if the wait failed (only present if succeeded is false) */
  error?: string;
}

// ===========================================
// Detailed Types Based on FastAPI Implementation
// ===========================================

// Agent result structure
export interface AgentResult {
  action?: string;
  output?: string;
  error?: string;
  [key: string]: any;
}

// Workflow-related types with proper structure
export interface WorkflowResult {
  action: string;
  params: Record<string, any>;
  result: Record<string, any>;
  timestamp: string;
}

export interface WorkflowStatusResult {
  succeeded: boolean;
  completed: boolean;
  results?: WorkflowResult[];
  total_actions?: number;
  session_id?: string;
  completed_at?: string;
}

// Multi-agent configuration
export interface SubAgentConfig {
  name: string;
  prompt: string;
  tool_schema: {
    description: string;
    input_schema: Record<string, any>;
  };
}

// Enqueue actions with detailed structure
export interface EnqueueAction {
  function: string;
  params: Record<string, any>;
  options?: {
    override_fail_state?: boolean;
    fail?: boolean;
  };
}

// Login session types
export interface LoginSessionData {
  cookies?: any[];
  localStorage?: Record<string, any>;
  sessionStorage?: Record<string, any>;
}

// ServiceTitan specific types
export interface ServiceTitanCall {
  id: string;
  [key: string]: any;
}

export interface ServiceTitanAvailability {
  date: string;
  time_blocks: string[];
  available: boolean;
}

// VGS Token handling (for secure data)
export interface VGSTokenMessage {
  request_id?: string;
  vgs_key: string;
  vgs_token: string;
  vgs_env: 'stg' | 'prod';
  session_id?: string;
}

export interface VGSTokenResponse {
  success: boolean;
  env?: string;
  key?: string;
  token?: string;
  value?: string;
  request_id?: string;
  timestamp?: string;
  error?: string;
  error_type?: string;
}

// Network response monitoring
export interface NetworkResponseData {
  url: string;
  status: number;
  headers: Record<string, string>;
  body?: any;
  timestamp: string;
}

// Session logs
export interface SessionLog {
  timestamp: string;
  action: string;
  params?: Record<string, any>;
  result?: Record<string, any>;
  error?: string;
}

// Session store item
export interface SessionStoreItem {
  key: string;
  value: any;
  timestamp?: string;
}

// ===========================================
// Common Types and Utilities
// ===========================================

export interface SimplexConfig {
  apiKey: string;
  baseUrl?: string;
}

export interface ErrorResponse {
  succeeded: false;
  error: string;
  status?: string;
  message?: string;
}

// Helper type for API responses
export type ApiResponse<T> = T | ErrorResponse;

// Generic action response
export interface ActionResponse {
  succeeded: boolean;
  error?: string;
}

// Session-related types
export interface SessionInfo {
  session_id: string;
  livestream_url?: string;
  connect_url?: string;
  vnc_url?: string;
}

// Workflow info
export interface WorkflowInfo {
  workflow_id: string;
  session_id?: string;
  completed?: boolean;
  results?: WorkflowResult[];
}

// Element-based action helpers
export interface ElementActionRequest {
  element_description: string;
  session_id?: string;
  override_fail_state?: boolean;
}

// Alternative names for commonly used types
export type NavigationRequest = GotoRequest;
export type NavigationResponse = GotoResponse;
export type SessionConnection = { session_id: string };
