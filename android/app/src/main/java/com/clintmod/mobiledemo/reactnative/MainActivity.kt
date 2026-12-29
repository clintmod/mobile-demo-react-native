package com.clintmod.mobiledemo.reactnative

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  override fun getMainComponentName(): String = "MobileDemo" // the name in app.json

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      object : DefaultReactActivityDelegate(this, mainComponentName) {
        // These become the props of the App component, in src/App.tsx.
        override fun getLaunchOptions(): Bundle {
          val info = Bundle()
          info.putString("version", BuildConfig.VERSION_NAME)
          info.putString("number", BuildConfig.VERSION_CODE.toString())
          info.putString("commit", BuildConfig.GIT_SHA)
          return info
        }
      }
}
