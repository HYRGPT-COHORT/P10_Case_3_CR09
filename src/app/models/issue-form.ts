export class IssueForm {
    id?: number;
    assignee!: string;
    projectId!: number;
    summary!: string;
    description!: string;
    priority!: string;
    status!: string;
    createdBy?: string;
    sprint?: string;
    storyPoint?: number;
    tags?: string;
    type?: string;
}
