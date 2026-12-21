import { lazy } from 'react';
import { RoutesConst } from '@/common/constants/routes.constant';

const PostsPage = lazy(() => import('@/routes/private/posts/posts.page'));
const SandBoxPage = lazy(() => import('@/routes/public/sandbox.page'));

const PostContentPage = lazy(
  () => import('@/routes/private/posts/post-content.page'),
);

export const privateRoutes = [
  {
    name: 'PostsPage',
    path: RoutesConst.POSTS,
    component: PostsPage,
  },
  {
    name: 'PostContentPage',
    path: RoutesConst.POST_CONTENT(),
    component: PostContentPage,
  },
    {
    name: 'SandboxPrivatePage',
    path: RoutesConst.SANDBOX_PRIVATE,
    component: SandBoxPage,
  },
];
