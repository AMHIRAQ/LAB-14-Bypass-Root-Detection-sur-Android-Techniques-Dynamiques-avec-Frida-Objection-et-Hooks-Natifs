package com.example.myapplication

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.myapplication.ui.theme.MyApplicationTheme
import java.io.BufferedReader
import java.io.File
import java.io.InputStreamReader

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyApplicationTheme {
                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                    val isRooted = remember { checkRoot() }
                    RootStatusDisplay(
                        isRooted = isRooted,
                        modifier = Modifier.padding(innerPadding)
                    )
                }
            }
        }
    }

    /**
     * Comprehensive root detection methods as described in Lab 14
     */
    private fun checkRoot(): Boolean {
        // 1. Check Build Tags for "test-keys"
        val buildTags = android.os.Build.TAGS
        if (buildTags != null && buildTags.contains("test-keys")) {
            return true
        }

        // 2. Check for common 'su' binary locations
        val paths = arrayOf(
            "/system/bin/su",
            "/system/xbin/su",
            "/sbin/su",
            "/system/su",
            "/system/bin/failsafe/su",
            "/data/local/xbin/su",
            "/data/local/bin/su",
            "/data/local/su",
            "/system/sd/xbin/su",
            "/usr/bin/su",
            "/system/xbin/busybox"
        )
        for (path in paths) {
            if (File(path).exists()) return true
        }

        // 3. Attempt to execute 'su'
        var process: Process? = null
        try {
            process = Runtime.getRuntime().exec(arrayOf("which", "su"))
            val reader = BufferedReader(InputStreamReader(process.inputStream))
            if (reader.readLine() != null) return true
        } catch (_: Throwable) {
            // Ignore
        } finally {
            process?.destroy()
        }

        return false
    }
}

@Composable
fun RootStatusDisplay(isRooted: Boolean, modifier: Modifier = Modifier) {
    Column(modifier = modifier.padding(24.dp)) {
        Text(
            text = "Security Check",
            style = MaterialTheme.typography.headlineMedium,
            modifier = Modifier.padding(bottom = 8.dp)
        )
        
        Text(
            text = if (isRooted) "ROOT DETECTED" else "DEVICE CLEAN",
            color = if (isRooted) Color.Red else Color(0xFF388E3C), // Dark Green
            fontWeight = FontWeight.Bold,
            fontSize = 24.sp
        )
        
        Text(
            text = if (isRooted) 
                "This device appears to be rooted. Access restricted." 
            else 
                "No root signatures found. Device is secure.",
            modifier = Modifier.padding(top = 8.dp)
        )
    }
}

@Preview(showBackground = true)
@Composable
fun RootStatusPreview() {
    MyApplicationTheme {
        RootStatusDisplay(isRooted = false)
    }
}
