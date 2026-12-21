import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/page-metadata'
import { OfferPageTemplate } from '@/src/components/templates/offer-page'

export const metadata: Metadata = pageMetadata({
  title: 'Services',
  description:
    'Custom software you own: one system that runs your business, custom stores and Shopify apps that sell, and senior engineers for teams that already write code, all sharing one home for your data.',
  path: '/services',
})

export default function ServicesPage() {
  return <OfferPageTemplate />
}
