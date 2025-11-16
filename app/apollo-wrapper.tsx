'use client'

import { ApolloClient, InMemoryCache, HttpLink, ApolloProvider, from, HttpOptions } from '@apollo/client'
import { onError } from '@apollo/client/link/error'
import { useMemo } from 'react'

export function ApolloWrapper({ children }: React.PropsWithChildren) {
  const client = useMemo(() => {
    // ブラウザから直接アクセスする場合と、Next.js APIルート経由の場合を試す
    const uri = typeof window !== 'undefined' 
      ? '/api/graphql'  // ブラウザからはNext.js APIルート経由
      : 'http://localhost:3000/graphql'  // サーバーサイドからは直接

    const httpLink = new HttpLink({
      uri,
      fetchOptions: { 
        cache: 'no-store',
        mode: 'cors',
      },
      credentials: 'same-origin',
    } as HttpOptions)

    const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
      if (graphQLErrors) {
        graphQLErrors.forEach(({ message, locations, path }) => {
          console.error(
            `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
          )
        })
      }

      if (networkError) {
        console.error(`[Network error]: ${networkError}`)
        // CORSエラーの場合の詳細情報
        if ('statusCode' in networkError) {
          console.error('Status code:', (networkError as any).statusCode)
        }
      }
    })

    return new ApolloClient({
      link: from([errorLink, httpLink]),
      cache: new InMemoryCache(),
      defaultOptions: {
        watchQuery: {
          errorPolicy: 'all',
        },
        query: {
          errorPolicy: 'all',
        },
      },
    })
  }, [])

  return <ApolloProvider client={client}>{children}</ApolloProvider>
}

