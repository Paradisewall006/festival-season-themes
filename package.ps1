# Builds the themes and packs a Marketplace-ready .vsix.
# Usage:  powershell -ExecutionPolicy Bypass -File package.ps1 [-Publisher your-publisher-id] [-ImageBaseUrl https://...]
# README images: the details page only shows images from https: addresses (relative paths and data: URIs show as broken).
#   With -ImageBaseUrl (e.g. https://raw.githubusercontent.com/<user>/<repo>/main), images/*.png links point there.
#   Without it, image lines are left out of the packed README so no broken picture is shown.
param([string]$Publisher = '', [string]$ImageBaseUrl = '')
$ErrorActionPreference = 'Stop'
$dir = $PSScriptRoot
$utf8 = New-Object Text.UTF8Encoding $false
Push-Location $dir
try {
    & node build.js | Out-Null
    & node --check extension.js
    if ($LASTEXITCODE) { throw 'extension.js has a syntax error' }

    $pkgText = [IO.File]::ReadAllText("$dir\package.json", $utf8)
    if ($Publisher) {
        $pkgText = $pkgText -replace '"publisher":\s*"[^"]*"', ('"publisher": "' + $Publisher + '"')
        [IO.File]::WriteAllText("$dir\package.json", $pkgText, $utf8)
    }
    $pkg = $pkgText | ConvertFrom-Json
    if (-not $ImageBaseUrl -and $pkg.repository -and $pkg.repository.url -match 'github\.com/([^/]+)/([^/.]+)') {
        $ImageBaseUrl = "https://raw.githubusercontent.com/$($Matches[1])/$($Matches[2])/main"
    }
    $repoUrl = if ($pkg.repository) { $pkg.repository.url -replace '\.git$', '' } else { '' }
    $esc = { param($s) [Security.SecurityElement]::Escape($s) }
    $tags = (@($pkg.keywords) + 'theme' + 'color-theme' | Select-Object -Unique) -join ','

    $ct = '<?xml version="1.0" encoding="utf-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension=".json" ContentType="application/json"/><Default Extension=".js" ContentType="application/javascript"/>' +
        '<Default Extension=".md" ContentType="text/markdown"/><Default Extension=".txt" ContentType="text/plain"/>' +
        '<Default Extension=".png" ContentType="image/png"/><Default Extension=".vsixmanifest" ContentType="text/xml"/></Types>'
    $man = @"
<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011" xmlns:d="http://schemas.microsoft.com/developer/vsx-schema-design/2011">
  <Metadata>
    <Identity Language="en-US" Id="$($pkg.name)" Version="$($pkg.version)" Publisher="$($pkg.publisher)"/>
    <DisplayName>$(& $esc $pkg.displayName)</DisplayName>
    <Description xml:space="preserve">$(& $esc $pkg.description)</Description>
    <Tags>$(& $esc $tags)</Tags>
    <Categories>$(($pkg.categories) -join ',')</Categories>
    <GalleryFlags>Public</GalleryFlags>
    <Properties>
      <Property Id="Microsoft.VisualStudio.Code.Engine" Value="$($pkg.engines.vscode)"/>
      <Property Id="Microsoft.VisualStudio.Code.ExtensionDependencies" Value=""/>
      <Property Id="Microsoft.VisualStudio.Code.ExtensionPack" Value=""/>
      <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="workspace"/>
      <Property Id="Microsoft.VisualStudio.Code.LocalizedLanguages" Value=""/>
      <Property Id="Microsoft.VisualStudio.Services.Branding.Color" Value="$($pkg.galleryBanner.color)"/>
      <Property Id="Microsoft.VisualStudio.Services.Branding.Theme" Value="$($pkg.galleryBanner.theme)"/>
      <Property Id="Microsoft.VisualStudio.Services.GitHubFlavoredMarkdown" Value="true"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.Source" Value="$repoUrl.git"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.Getstarted" Value="$repoUrl.git"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.GitHub" Value="$repoUrl.git"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.Support" Value="$repoUrl/issues"/>
      <Property Id="Microsoft.VisualStudio.Services.Links.Learn" Value="$repoUrl#readme"/>
      <Property Id="Microsoft.VisualStudio.Services.Content.Pricing" Value="Free"/>
    </Properties>
    <License>extension/LICENSE.txt</License>
    <Icon>extension/icon.png</Icon>
  </Metadata>
  <Installation><InstallationTarget Id="Microsoft.VisualStudio.Code"/></Installation>
  <Dependencies/>
  <Assets>
    <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Content.Details" Path="extension/README.md" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Content.Changelog" Path="extension/CHANGELOG.md" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Content.License" Path="extension/LICENSE.txt" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Icons.Default" Path="extension/icon.png" Addressable="true"/>
  </Assets>
</PackageManifest>
"@
    Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
    Get-ChildItem $dir -Filter '*.vsix' | Remove-Item -Force
    $vsix = Join-Path $dir "$($pkg.name)-$($pkg.version).vsix"
    $zip = [IO.Compression.ZipFile]::Open($vsix, 'Create')
    try {
        $readme = [IO.File]::ReadAllText("$dir\README.md", $utf8)
        if ($ImageBaseUrl) {
            $readme = $readme -replace '\]\((images/[\w.-]+\.png)\)', ('](' + $ImageBaseUrl.TrimEnd('/') + '/$1)')
        } else {
            $readme = $readme -replace '(?m)^!\[[^\]]*\]\(images/[\w.-]+\.png\)\r?\n(\r?\n)?', ''
        }
        foreach ($e in @(@('[Content_Types].xml', $ct), @('extension.vsixmanifest', $man), @('extension/README.md', $readme))) {
            $w = New-Object IO.StreamWriter($zip.CreateEntry($e[0]).Open(), $utf8); $w.Write($e[1]); $w.Close()
        }
        $files = @('package.json', 'extension.js', 'CHANGELOG.md', 'LICENSE.txt', 'icon.png') +
            (Get-ChildItem "$dir\images" -Filter *.png -ErrorAction SilentlyContinue | ForEach-Object { "images/$($_.Name)" }) +
            (Get-ChildItem "$dir\themes" -Filter *.json | ForEach-Object { "themes/$($_.Name)" })
        foreach ($f in $files) { [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $dir $f), "extension/$f") }
    } finally { $zip.Dispose() }
    "{0}  ({1} KB, publisher: {2})" -f $vsix, [int]((Get-Item $vsix).Length / 1KB), $pkg.publisher
} finally { Pop-Location }
