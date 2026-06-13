import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureResourcesPolicysetdefinitions implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Resources Policysetdefinitions',
                name: 'N8nDevAzureResourcesPolicysetdefinitions',
                icon: { light: 'file:./azure-resources-policysetdefinitions.png', dark: 'file:./azure-resources-policysetdefinitions.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Define policies to manage resource access at a scope.',
                defaults: { name: 'Azure Resources Policysetdefinitions' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureResourcesPolicysetdefinitionsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
