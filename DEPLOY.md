# 部署说明

如果使用 Cloudflare Pages 连接 GitHub 仓库，请上传本源码包的内容，而不是只上传 `dist` 文件夹。

推荐配置：

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Node version: 仓库已包含 `.nvmrc` 和 `.node-version`，值为 `22.12.0`

如果只上传已经构建好的 `dist` 内容，则不要填写 `npm run build`，否则平台会因为找不到 `package.json` 构建失败。
