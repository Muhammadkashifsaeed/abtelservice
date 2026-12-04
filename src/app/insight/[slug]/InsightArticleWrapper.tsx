'use client';

import dynamic from 'next/dynamic';

const InsightArticleClient = dynamic(() => import('./InsightArticleClient'), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default function InsightArticleWrapper({ post, more, body }) {
  return <InsightArticleClient post={post} more={more} body={body} />;
}