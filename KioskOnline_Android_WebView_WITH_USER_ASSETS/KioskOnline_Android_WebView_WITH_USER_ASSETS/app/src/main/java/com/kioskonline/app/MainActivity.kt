package com.kioskonline.app
import android.annotation.SuppressLint
import android.os.Bundle
import android.webkit.*
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
class MainActivity: AppCompatActivity(){
  private lateinit var web: WebView
  @SuppressLint("SetJavaScriptEnabled")
  override fun onCreate(savedInstanceState: Bundle?){
    super.onCreate(savedInstanceState)
    setContentView(R.layout.activity_main)
    web = findViewById(R.id.webview)
    with(web.settings){
      javaScriptEnabled = true; domStorageEnabled = true; cacheMode = WebSettings.LOAD_DEFAULT
      builtInZoomControls = true; displayZoomControls = false; useWideViewPort = true; loadWithOverviewMode = true
      allowFileAccess = true; allowContentAccess = true; allowFileAccessFromFileURLs = true; allowUniversalAccessFromFileURLs = true
      mediaPlaybackRequiresUserGesture = true
    }
    web.webViewClient = object: WebViewClient(){ override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) = false }
    web.webChromeClient = WebChromeClient()
    web.loadUrl("file:///android_asset/KioskOnlineEV02/index.html")
    onBackPressedDispatcher.addCallback(this, object: OnBackPressedCallback(true){ override fun handleOnBackPressed(){ if(web.canGoBack()) web.goBack() else finish() } })
  }
  override fun onDestroy(){ web.destroy(); super.onDestroy() }
}