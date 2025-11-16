# Todo App Frontend

Next.jsとGraphQL Apollo Clientを使用したTodoアプリケーションのフロントエンドです。

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### GraphQLコード生成

バックエンドサーバーが起動している状態で、以下のコマンドを実行してGraphQLの型とフックを生成します：

```bash
npm run codegen
```

開発中は、ファイルの変更を監視して自動生成するwatchモードも使用できます：

```bash
npm run codegen:watch
```

### 開発サーバーの起動

```bash
npm run dev
```

アプリケーションは [http://localhost:3001](http://localhost:3001) で起動します（バックエンドが3000を使用しているため）。

## 構成

- **Next.js 14**: App Routerを使用
- **GraphQL Apollo Client**: バックエンドのGraphQL APIと通信
- **GraphQL Code Generator**: 型安全なGraphQLクエリとミューテーションを自動生成
- **TypeScript**: 型安全性を確保

## バックエンド接続

バックエンドサーバーは `http://localhost:3000/graphql` で動作していることを想定しています。

## GraphQLクエリの定義

GraphQLクエリとミューテーションは `graphql/` ディレクトリ内の `.graphql` ファイルに定義します：

- `graphql/queries.graphql`: クエリ定義
- `graphql/mutations.graphql`: ミューテーション定義

コード生成を実行すると、`gql/` ディレクトリに型安全なReactフックが自動生成されます。

## 主な機能

- Todoの一覧表示
- Todoの作成
- Todoの完了状態の切り替え
- Todoの削除
