# LATIELLE MARKET HUB Android release

- Play package: `com.base6a0deccf3948ad03a196e434.app`
- Version code: `5`
- Version name: `2.124641.1`
- Target SDK: `36`
- Website: `https://latiellemarkethub.co.ke`

The Android wrapper loads the production website. It handles file selection for listing documents and requests location permission before granting geolocation to the site.

## Signing

Use the existing LATIELLE upload key and alias `upload`. Never commit the `.jks` file, `keystore.properties`, passwords, or signed bundles. The example configuration is in `keystore.properties.example`.

For a local build, copy `keystore.properties.example` to `keystore.properties`, then enter the real key path and passwords on your own machine. The `.gitignore` excludes the real file and key.

## Build

On Windows:

```powershell
cd android
./gradlew.bat bundleRelease
```

The signed bundle is written to `android/app/build/outputs/bundle/release/app-release.aab`.
