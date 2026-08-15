export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type LeadStatus =
	| 'new'
	| 'contacted'
	| 'qualified'
	| 'proposal'
	| 'negotiation'
	| 'won'
	| 'lost';
export type PipelineStage =
	| 'new'
	| 'contacted'
	| 'proposal'
	| 'negotiation'
	| 'won'
	| 'lost';
/** Task column id (dynamic kanban status). */
export type TaskStatus = string;

export interface TaskColumn {
	id: string;
	title: string;
	isStartColumn?: boolean;
	isCompleteColumn?: boolean;
}
export type TicketStatus = 'new' | 'open' | 'pending' | 'resolved' | 'closed';
export type TicketDepartment =
	| 'Sales Department'
	| 'Marketing Department'
	| 'Support Department'
	| 'Billing Department'
	| 'Product Department';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue';

export interface Customer {
	id: string;
	name: string;
	email: string;
	phone: string;
	company: string;
	status: 'active' | 'inactive' | 'churned';
	revenue: number;
	joinedAt: string;
	avatar?: string;
	location: string;
	tags: string[];
}

export interface Lead {
	id: string;
	name: string;
	title: string;
	email: string;
	phone: string;
	company: string;
	location: string;
	industry: string;
	companySize: string;
	revenue: string;
	education: string[];
	technology: string;
	linkedInUrl: string;
	skills: string[];
	department: string;
	status: LeadStatus;
	score: number;
	source: string;
	value: number;
	assignedTo: string;
	createdAt: string;
}

export type LeadFilters = {
	name: string;
	titles: string[];
	locations: string[];
	industry: string;
	companySizes: string[];
	revenues: string[];
	keyword: string;
	education: string[];
	technology: string;
	contactInfo: string;
	socialMedia: string;
	skills: string;
	department: string;
};

export interface Deal {
	id: string;
	title: string;
	company: string;
	value: number;
	stage: PipelineStage;
	owner: string;
	probability: number;
	closeDate: string;
}

export interface Task {
	id: string;
	title: string;
	description: string;
	priority: Priority;
	status: TaskStatus;
	dueDate: string;
	assignee: string;
	progress: number;
}

export interface Activity {
	id: string;
	type: 'call' | 'email' | 'meeting' | 'note' | 'deal';
	title: string;
	description: string;
	user: string;
	timestamp: string;
}

export interface Note {
	id: string;
	content: string;
	author: string;
	createdAt: string;
}

export interface Document {
	id: string;
	name: string;
	type: string;
	size: string;
	uploadedAt: string;
}

export type FileCategory = 'contract' | 'pdf' | 'image' | 'document';
export type FileShareAccess = 'private' | 'team' | 'public';

export interface FileDocument {
	id: string;
	name: string;
	description: string;
	category: FileCategory;
	extension: string;
	size: string;
	sizeBytes: number;
	folder: string;
	relatedTo?: string;
	tags: string[];
	shareAccess: FileShareAccess;
	shareLink?: string;
	sharedWith: string[];
	uploadedBy: string;
	uploadedAt: string;
	updatedAt: string;
	version: number;
	thumbnailColor?: string;
}

export interface Product {
	id: string;
	name: string;
	sku: string;
	price: number;
	stock: number;
	category: string;
	status: 'active' | 'inactive';
}

export type SubscriptionPlanId = 'starter' | 'growth' | 'enterprise';
export type BillingCycle = 'monthly' | 'yearly';
export type BillingRecordStatus = 'processing' | 'success' | 'failed';
export type SubscriptionStatus =
	| 'active'
	| 'trialing'
	| 'past_due'
	| 'canceled'
	| 'paused';
export type TenantStatus = 'active' | 'trialing' | 'suspended' | 'churned';

export interface PlanLimits {
	contacts: number;
	users: number;
	storageGb: number;
	apiCallsPerMonth: number;
	automations: number;
}

export interface SubscriptionPlan {
	id: SubscriptionPlanId;
	name: string;
	badge: string;
	badgeVariant: 'free' | 'pro' | 'advance';
	monthlyPrice: number | null;
	yearlyPrice: number | null;
	features: string[];
	highlighted?: boolean;
	trialDays?: number;
	limits: PlanLimits;
}

export interface BillingRecord {
	id: string;
	planId: SubscriptionPlanId;
	planLabel: string;
	amount: number;
	purchaseDate: string;
	endDate: string;
	status: BillingRecordStatus;
	billingCycle: BillingCycle;
}

export interface UserSubscription {
	currentPlanId: SubscriptionPlanId;
	billingCycle: BillingCycle;
	status: SubscriptionStatus;
	trialEndsAt?: string;
	renewsAt?: string;
	startedAt: string;
}

export interface UsageMetrics {
	contacts: number;
	users: number;
	storageGb: number;
	apiCalls: number;
	automations: number;
}

export interface SaasTenant {
	id: string;
	name: string;
	slug: string;
	ownerEmail: string;
	planId: SubscriptionPlanId;
	status: TenantStatus;
	usersCount: number;
	contactsCount: number;
	trialEndsAt?: string;
	createdAt: string;
	mrr: number;
}

export interface Invoice {
	id: string;
	number: string;
	customer: string;
	amount: number;
	status: InvoiceStatus;
	dueDate: string;
	issuedAt: string;
}

export interface Payment {
	id: string;
	customer: string;
	amount: number;
	method: string;
	status: 'completed' | 'pending' | 'failed';
	date: string;
}

export type PaymentGatewayId = 'stripe' | 'paypal' | 'sslcommerz' | 'razorpay';

export type GatewayTransactionStatus =
	| 'completed'
	| 'pending'
	| 'failed'
	| 'refunded'
	| 'partially_refunded';

export interface PaymentGateway {
	id: PaymentGatewayId;
	name: string;
	description: string;
	brand: string;
	brandColor: string;
	features: string[];
	currencies: string[];
}

export interface GatewayTransaction {
	id: string;
	reference: string;
	customer: string;
	email: string;
	amount: number;
	currency: string;
	gateway: PaymentGatewayId;
	status: GatewayTransactionStatus;
	invoiceNumber?: string;
	description?: string;
	date: string;
}

export type RefundStatus = 'pending' | 'completed' | 'failed';

export interface RefundRecord {
	id: string;
	transactionId: string;
	transactionReference: string;
	customer: string;
	amount: number;
	currency: string;
	gateway: PaymentGatewayId;
	reason: string;
	status: RefundStatus;
	requestedAt: string;
	processedAt?: string;
}

export interface TicketAttachment {
	id: string;
	name: string;
	size: string;
	type: 'pdf' | 'image' | 'document';
}

export interface TicketMessage {
	id: string;
	senderType: 'customer' | 'agent';
	senderName: string;
	senderEmail?: string;
	body: string;
	createdAt: string;
	attachments?: TicketAttachment[];
}

export interface TicketContact {
	name: string;
	email: string;
	avatarColor?: string;
}

export interface Ticket {
	id: string;
	subject: string;
	contact: TicketContact;
	preview: string;
	priority: Priority;
	status: TicketStatus;
	department: TicketDepartment;
	assignee: string;
	createdAt: string;
	updatedAt: string;
	messages: TicketMessage[];
}

export type UserRoleId =
	| 'admin'
	| 'manager'
	| 'sales-agent'
	| 'support-agent'
	| 'accountant';

export type PermissionKey =
	| 'users.manage'
	| 'leads.read'
	| 'leads.write'
	| 'deals.manage'
	| 'tickets.manage'
	| 'invoices.read'
	| 'reports.view'
	| 'settings.manage'
	| 'automation.manage';

export type AccessLevel = 'none' | 'read' | 'write';

export interface User {
	id: string;
	name: string;
	email: string;
	role: UserRoleId;
	department: string;
	status: 'active' | 'inactive';
	lastActive: string;
	managerId?: string;
	phone?: string;
}

export interface DepartmentRecord {
	id: string;
	name: string;
	description: string;
	headName: string;
	memberCount: number;
}

export interface SystemRole {
	id: UserRoleId;
	name: string;
	description: string;
	userCount: number;
	permissions: Record<PermissionKey, boolean>;
}

export interface AccessModule {
	id: string;
	name: string;
	description: string;
	access: Record<UserRoleId, AccessLevel>;
}

export interface Notification {
	id: string;
	title: string;
	message: string;
	read: boolean;
	timestamp: string;
	type: 'info' | 'success' | 'warning' | 'error';
}

export interface CalendarEvent {
	id: string;
	title: string;
	date: string;
	time: string;
	type: 'meeting' | 'call' | 'deadline' | 'reminder';
	attendees: string[];
}

export type EmailCampaignStatus = 'draft' | 'scheduled' | 'sent' | 'paused';

export interface EmailCampaign {
	id: string;
	name: string;
	subject: string;
	previewText: string;
	audience: string;
	status: EmailCampaignStatus;
	scheduledAt: string;
	sentAt?: string;
	recipients: number;
	openRate: number;
	clickRate: number;
	createdBy: string;
	createdAt: string;
	body: string;
}

export type SmsCampaignStatus = 'draft' | 'scheduled' | 'sent' | 'paused';

export interface SmsCampaign {
	id: string;
	name: string;
	message: string;
	audience: string;
	status: SmsCampaignStatus;
	scheduledAt: string;
	sentAt?: string;
	recipients: number;
	deliveryRate: number;
	responseRate: number;
	senderId: string;
	createdBy: string;
	createdAt: string;
}

export type ThemeColor =
	| 'neutral'
	| 'blue'
	| 'green'
	| 'orange'
	| 'violet'
	| 'rose';
export type ThemeRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type ThemeFont =
	| 'geist'
	| 'inter'
	| 'roboto'
	| 'poppins'
	| 'open-sans'
	| 'lato'
	| 'nunito'
	| 'merriweather'
	| 'jetbrains-mono'
	| 'system'
	| 'serif'
	| 'mono';

export interface ThemeSettings {
	color: ThemeColor;
	radius: ThemeRadius;
	font: ThemeFont;
}

export type KnowledgeArticleStatus = 'published' | 'draft' | 'archived';
export type KnowledgeArticleType = 'folder' | 'article';

export interface KnowledgeAuthor {
	name: string;
	initials: string;
}

export interface KnowledgeArticle {
	id: string;
	title: string;
	type: KnowledgeArticleType;
	status: KnowledgeArticleStatus;
	parentId: string | null;
	author: KnowledgeAuthor;
	lastEditedAt: string;
	quickLook?: string;
	content: string;
	views: number;
	helpfulCount: number;
}

export interface KnowledgeComment {
	id: string;
	articleId: string;
	author: string;
	body: string;
	createdAt: string;
}

export interface KnowledgeActivity {
	id: string;
	articleId: string;
	action: string;
	user: string;
	timestamp: string;
}

export type WorkflowStatus = 'active' | 'paused' | 'draft';
export type WorkflowCategory = 'lead' | 'deal' | 'email' | 'task' | 'general';

export type WorkflowTriggerType =
	| 'lead-created'
	| 'deal-stage-changed'
	| 'task-due'
	| 'email-opened'
	| 'form-submitted';

export type WorkflowActionType =
	| 'assign-lead'
	| 'send-email'
	| 'create-task'
	| 'send-notification'
	| 'update-deal-stage'
	| 'schedule-follow-up';

export type WorkflowStepType = 'trigger' | 'action' | 'delay';

export interface WorkflowStep {
	id: string;
	type: WorkflowStepType;
	label: string;
	description: string;
	triggerType?: WorkflowTriggerType;
	actionType?: WorkflowActionType;
	delayHours?: number;
}

export interface Workflow {
	id: string;
	name: string;
	description: string;
	category: WorkflowCategory;
	status: WorkflowStatus;
	trigger: WorkflowTriggerType;
	actions: WorkflowActionType[];
	steps: WorkflowStep[];
	runs: number;
	successRate: number;
	lastRunAt?: string;
	createdBy: string;
	createdAt: string;
	updatedAt: string;
}

export interface WorkflowTemplate {
	id: string;
	name: string;
	description: string;
	category: WorkflowCategory;
	trigger: WorkflowTriggerType;
	actions: WorkflowActionType[];
	popular?: boolean;
}

export type AiChatRole = 'user' | 'assistant';

export interface AiChatMessage {
	id: string;
	role: AiChatRole;
	content: string;
	createdAt: string;
}

export type AiEmailTone =
	| 'professional'
	| 'friendly'
	| 'persuasive'
	| 'concise';

export type AiSuggestionCategory =
	| 'lead'
	| 'deal'
	| 'email'
	| 'task'
	| 'insight';

export type AiSuggestionPriority = 'high' | 'medium' | 'low';

export interface AiSmartSuggestion {
	id: string;
	title: string;
	description: string;
	category: AiSuggestionCategory;
	priority: AiSuggestionPriority;
	actionLabel: string;
}

export type AiLeadTrend = 'up' | 'down' | 'stable';

export interface AiLeadPrediction {
	id: string;
	leadName: string;
	company: string;
	currentScore: number;
	predictedScore: number;
	conversionProbability: number;
	trend: AiLeadTrend;
	factors: string[];
	estimatedValue: number;
}

export interface AiSalesForecastPoint {
	month: string;
	actual?: number;
	forecast: number;
	confidence: number;
}
