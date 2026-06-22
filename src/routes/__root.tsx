import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Layout } from '@/components/storefront'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Panthera Pants | Premium Minimalist Pant Shop',
      },
      {
        name: 'description',
        content:
          'Shop premium formal pants, chinos, cargos, linen trousers, and denim with simple WhatsApp ordering.',
      },
    ],
  }),
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
