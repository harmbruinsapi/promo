import type { NextApiRequest, NextApiResponse } from 'next';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_API = 'https://api.github.com';
const REPO_OWNER = 'harmbruinsapi';
const REPO_NAME = 'synergytechhub';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (!GITHUB_TOKEN) {
    return res.status(500).json({ error: 'GitHub token not configured' });
  }

  const { action, workflowId } = req.query;

  try {
    if (action === 'list') {
      const response = await fetch(
        `${GITHUB_API}/repos/${REPO_OWNER}/${REPO_NAME}/actions/workflows`,
        {
          headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
          },
        }
      );
      const data = await response.json();
      return res.status(200).json(data);
    }

    if (action === 'runs') {
      const response = await fetch(
        `${GITHUB_API}/repos/${REPO_OWNER}/${REPO_NAME}/actions/runs?per_page=20`,
        {
          headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
          },
        }
      );
      const data = await response.json();
      return res.status(200).json(data);
    }

    if (action === 'trigger' && req.method === 'POST') {
      const { ref = 'main', inputs = {} } = req.body;
      
      const response = await fetch(
        `${GITHUB_API}/repos/${REPO_OWNER}/${REPO_NAME}/actions/workflows/${workflowId}/dispatches`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ref, inputs }),
        }
      );

      if (response.status === 204) {
        return res.status(200).json({ success: true, message: 'Workflow triggered successfully' });
      } else {
        const error = await response.text();
        return res.status(response.status).json({ error });
      }
    }

    res.status(400).json({ error: 'Invalid action' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
