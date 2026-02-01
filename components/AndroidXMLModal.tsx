import React from 'react';
import { X, Copy, Check, FileCode } from 'lucide-react';

interface AndroidXMLModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidXMLModal: React.FC<AndroidXMLModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState('');

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  if (!isOpen) return null;

  const xmlFiles = [
    {
        name: 'res/layout/activity_quiz_player.xml',
        content: `<?xml version="1.0" encoding="utf-8"?>
<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@color/white">

    <!-- Header -->
    <androidx.appcompat.widget.Toolbar
        android:id="@+id/toolbar"
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize"
        android:background="@color/deep_blue">
        <TextView text="Assessment" style="@style/ToolbarTitleStyle"/>
        <TextView text="Time: 15:00" android:layout_gravity="end" android:textColor="@color/white" android:layout_marginEnd="16dp"/>
    </androidx.appcompat.widget.Toolbar>

    <!-- Progress Bar -->
    <ProgressBar
        android:id="@+id/progressBar"
        style="?android:attr/progressBarStyleHorizontal"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_below="@id/toolbar"
        android:progressDrawable="@drawable/custom_progress"/>

    <!-- Question Area -->
    <ScrollView
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:layout_below="@id/progressBar"
        android:layout_above="@id/footer">
        
        <LinearLayout
            android:orientation="vertical"
            android:padding="24dp"
            android:layout_width="match_parent"
            android:layout_height="wrap_content">
            
            <TextView
                android:text="QUESTION 1"
                android:textColor="@color/blue_primary"
                android:textStyle="bold"
                android:layout_marginBottom="8dp"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"/>

            <TextView
                android:text="What is the first step in resolving a conflict?"
                android:textSize="20sp"
                android:textColor="@color/black"
                android:textStyle="bold"
                android:layout_marginBottom="24dp"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"/>

            <!-- Options Radio Group -->
            <RadioGroup
                android:layout_width="match_parent"
                android:layout_height="wrap_content">
                <RadioButton
                    android:text="Active Listening"
                    android:background="@drawable/selector_option_bg"
                    android:button="@null"
                    android:padding="16dp"
                    android:layout_marginBottom="12dp"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"/>
                <!-- More RadioButtons... -->
            </RadioGroup>

        </LinearLayout>
    </ScrollView>

    <!-- Footer Navigation -->
    <LinearLayout
        android:id="@+id/footer"
        android:layout_alignParentBottom="true"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="horizontal"
        android:padding="16dp"
        android:background="@color/white"
        android:elevation="8dp">

        <Button
            android:text="Previous"
            style="@style/Widget.MaterialComponents.Button.OutlinedButton"
            android:layout_weight="1"
            android:layout_width="0dp"
            android:layout_height="wrap_content"/>

        <TextView
            android:text="1 / 10"
            android:gravity="center"
            android:layout_weight="1"
            android:layout_width="0dp"
            android:layout_height="match_parent"/>

        <Button
            android:text="Next"
            android:backgroundTint="@color/deep_blue"
            android:textColor="@color/white"
            android:layout_weight="1"
            android:layout_width="0dp"
            android:layout_height="wrap_content"/>

    </LinearLayout>

</RelativeLayout>`
    },
    {
        name: 'res/layout/activity_quiz_result.xml',
        content: `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:gravity="center"
    android:background="@color/white"
    android:padding="24dp">

    <!-- Score Circle -->
    <FrameLayout
        android:layout_width="180dp"
        android:layout_height="180dp"
        android:layout_marginBottom="32dp">
        <View
            android:background="@drawable/circle_white_border"
            android:layout_width="match_parent"
            android:layout_height="match_parent"/>
        <LinearLayout
            android:orientation="vertical"
            android:gravity="center"
            android:layout_width="match_parent"
            android:layout_height="match_parent">
            <TextView
                android:text="8"
                android:textSize="64sp"
                android:textStyle="bold"
                android:textColor="@color/green_500"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"/>
            <TextView
                android:text="OUT OF 10"
                android:textStyle="bold"
                android:textColor="@color/grey"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"/>
        </LinearLayout>
    </FrameLayout>

    <TextView
        android:text="Good Job!"
        android:textSize="28sp"
        android:textStyle="bold"
        android:textColor="@color/deep_blue"
        android:layout_marginBottom="8dp"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"/>

    <TextView
        android:text="Keep practicing to improve."
        android:textColor="@color/grey"
        android:layout_marginBottom="48dp"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"/>

    <Button
        android:text="View Leaderboard"
        android:backgroundTint="@color/deep_blue"
        android:padding="12dp"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginBottom="16dp"/>

    <LinearLayout
        android:orientation="horizontal"
        android:layout_width="match_parent"
        android:layout_height="wrap_content">
        <Button
            android:text="Retry"
            style="@style/Widget.MaterialComponents.Button.OutlinedButton"
            android:layout_weight="1"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_marginEnd="8dp"/>
        <Button
            android:text="Share"
            style="@style/Widget.MaterialComponents.Button.OutlinedButton"
            android:layout_weight="1"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_marginStart="8dp"/>
    </LinearLayout>

</LinearLayout>`
    },
    {
        name: 'res/layout/activity_training_details.xml',
        content: `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:background="@color/background_light">

    <!-- Header -->
    <androidx.appcompat.widget.Toolbar
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize"
        android:background="@color/white"
        app:titleTextColor="@color/black">
        <TextView text="Training Details" style="@style/ToolbarTitleStyleBlack"/>
    </androidx.appcompat.widget.Toolbar>

    <ScrollView
        android:layout_width="match_parent"
        android:layout_height="match_parent">
        
        <LinearLayout
            android:orientation="vertical"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:padding="16dp">

            <!-- Overview Card -->
            <androidx.cardview.widget.CardView
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                app:cardCornerRadius="12dp"
                app:cardElevation="2dp">
                <LinearLayout
                    android:orientation="vertical"
                    android:padding="16dp"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content">
                    
                    <TextView text="Course • Mandatory" android:textSize="12sp" android:textColor="@color/grey"/>
                    <TextView text="Conflict Resolution Hindi" android:textStyle="bold" android:textSize="16sp" android:layout_marginBottom="16dp"/>

                    <LinearLayout android:orientation="horizontal" android:weightSum="3" android:layout_width="match_parent" android:layout_height="wrap_content">
                         <!-- Stats items -->
                    </LinearLayout>

                    <Button text="Continue" android:backgroundTint="@color/blue_primary" android:layout_width="match_parent" android:layout_height="wrap_content"/>
                </LinearLayout>
            </androidx.cardview.widget.CardView>

            <!-- Details Expandable -->
            <TextView text="Training Details" android:padding="16dp" android:textStyle="bold"/>
            <LinearLayout android:orientation="vertical" android:background="@color/white" android:padding="16dp">
                 <!-- Grid of details -->
            </LinearLayout>

            <!-- Progress Expandable -->
            <TextView text="Progress & Results" android:padding="16dp" android:textStyle="bold"/>
            <androidx.cardview.widget.CardView
                android:layout_width="match_parent"
                android:layout_height="wrap_content">
                <!-- Assignment card content -->
            </androidx.cardview.widget.CardView>

        </LinearLayout>
    </ScrollView>
</LinearLayout>`
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#1e1e1e] w-full max-w-2xl max-h-[85vh] rounded-xl shadow-2xl flex flex-col overflow-hidden text-gray-300 ring-1 ring-white/10">
        <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-[#252526]">
          <h2 className="font-semibold text-white flex items-center gap-2">
            <div className="bg-[#0FA1FD]/20 p-1.5 rounded-md">
              <FileCode size={18} className="text-[#0FA1FD]" />
            </div>
            <span>Android XML Resources</span>
          </h2>
          <button onClick={onClose} className="hover:bg-gray-700 p-2 rounded-full transition-colors text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>
        
        <div className="overflow-y-auto flex-1 p-0 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
          {xmlFiles.map((file) => (
            <div key={file.name} className="border-b border-gray-700 last:border-0">
              <div className="px-4 py-3 bg-[#2d2d2d] flex justify-between items-center sticky top-0 z-10 border-b border-gray-700/50">
                <span className="text-xs font-mono text-[#9cdcfe] font-medium">{file.name}</span>
                <button 
                  onClick={() => copyToClipboard(file.content, file.name)}
                  className="text-xs flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                >
                  {copied === file.name ? <Check size={14} className="text-green-400"/> : <Copy size={14}/>}
                  {copied === file.name ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-[#d4d4d4] selection:bg-[#0FA1FD]/30">
                {file.content}
              </pre>
            </div>
          ))}
        </div>
        
        <div className="p-3 bg-[#252526] border-t border-gray-700 text-xs text-gray-500 text-center">
          Copy these files to your Android Studio project's res folder
        </div>
      </div>
    </div>
  );
};