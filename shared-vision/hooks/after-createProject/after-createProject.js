const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

module.exports = function (hookArgs) {
  const appRootFolder = hookArgs.projectDir
  const toolsDir = path.join(appRootFolder, 'tools')
  const vscodeDir = path.join(appRootFolder, '.vscode')
  const srcGitignore = path.join(toolsDir, 'dot.gitignore')
  const destGitignore = path.join(appRootFolder, '.gitignore')
  const srcVscodeExtensions = path.join(toolsDir, 'vscode.extensions.json')
  const destVscodeExtensions = path.join(vscodeDir, 'extensions.json')

  try {
    fs.mkdirSync(vscodeDir)
    fs.copyFileSync(srcVscodeExtensions, destVscodeExtensions)
    fs.copyFileSync(srcGitignore, destGitignore)
    initBundlerConfig(appRootFolder)
  } catch (error) {
    console.log(error)
  }
  try {
    deleteFolderSync(toolsDir)

    const readme = path.join(appRootFolder, 'README.md')
    fs.unlinkSync(readme)

    deleteFolderSync(__dirname)
  } catch (error) {
    console.log(error)
  }

  function deleteFolderSync(folderPath) {
    if (fs.statSync(folderPath).isDirectory()) {
      fs.readdirSync(folderPath).forEach((file) => {
        const content = path.join(folderPath, file)
        const contentDirs = fs.statSync(content).isDirectory()

        if (contentDirs) {
          deleteFolderSync(content)
        } else {
          fs.unlinkSync(content)
        }
      })

      fs.rmdirSync(folderPath)
    }
  }

  function initBundlerConfig(appRootFolder) {
    const { dependencies, devDependencies } = JSON.parse(
      fs.readFileSync(path.join(appRootFolder, 'package.json'), 'utf8')
    )

    if ({ ...dependencies, ...devDependencies }['@nativescript/vite']) {
      initViteConfig(appRootFolder)
    } else {
      initWebpackConfig(appRootFolder)
    }
  }

  function initViteConfig(appRootFolder) {
    // the package exports neither its package.json nor its bin
    const binPath = path.join(
      path.dirname(
        require.resolve('@nativescript/vite', { paths: [appRootFolder] })
      ),
      'bin/cli.cjs'
    )

    // init sets the bundler by running `ns`, which is not on the PATH when the
    // CLI was started through npx, so the project's own copy is put there
    const pathKey =
      Object.keys(process.env).find((key) => key.toUpperCase() === 'PATH') ||
      'PATH'
    const localBin = path.join(appRootFolder, 'node_modules', '.bin')

    execSync(`node "${binPath}" init`, {
      cwd: appRootFolder,
      stdio: 'inherit',
      env: {
        ...process.env,
        [pathKey]: [localBin, process.env[pathKey]].join(path.delimiter),
      },
    })
  }

  function initWebpackConfig(appRootFolder) {
    const binPath = path.resolve(
      require
        .resolve('@nativescript/webpack/package.json', {
          paths: [appRootFolder],
        })
        .replace('package.json', 'dist/bin/index.js')
    )

    // init webpack config
    execSync(`node "${binPath}" init`, {
      cwd: appRootFolder,
      stdio: 'inherit',
    })
  }
}
