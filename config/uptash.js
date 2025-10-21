import { Client as WorkflowClient } from '@upstash/workflow';

import { QTASH_TOKEN, QSTASH_URL } from './env.js';

export const workflowClient = new WorkflowClient({
    baseUrl: QSTASH_URL,
    token: QTASH_TOKEN
})