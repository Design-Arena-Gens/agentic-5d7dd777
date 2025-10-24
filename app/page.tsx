'use client';

import { useState, useEffect } from 'react';
import { Download, History, Settings, Moon, Sun, Video, Music, Loader2, CheckCircle, XCircle, Trash2 } from 'lucide-react';

interface DownloadItem {
  id: string;
  url: string;
  title: string;
  format: string;
  quality: string;
  progress: number;
  status: 'pending' | 'downloading' | 'completed' | 'failed';
  timestamp: Date;
  size?: string;
  speed?: string;
}

interface FormatOption {
  format: string;
  quality: string;
  type: 'video' | 'audio';
}

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'download' | 'history' | 'settings'>('download');
  const [url, setUrl] = useState('');
  const [showFormats, setShowFormats] = useState(false);
  const [availableFormats, setAvailableFormats] = useState<FormatOption[]>([]);
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [history, setHistory] = useState<DownloadItem[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const analyzeUrl = async () => {
    if (!url.trim()) return;
    
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const formats: FormatOption[] = [
        { format: 'mp4', quality: '1080p', type: 'video' },
        { format: 'mp4', quality: '720p', type: 'video' },
        { format: 'mp4', quality: '480p', type: 'video' },
        { format: 'mp4', quality: '360p', type: 'video' },
        { format: 'mp4', quality: '144p', type: 'video' },
        { format: 'mp3', quality: '320kbps', type: 'audio' },
        { format: 'mp3', quality: '192kbps', type: 'audio' },
        { format: 'mp3', quality: '128kbps', type: 'audio' },
      ];
      
      setAvailableFormats(formats);
      setShowFormats(true);
      setIsAnalyzing(false);
    }, 1500);
  };

  const startDownload = (format: FormatOption) => {
    const newDownload: DownloadItem = {
      id: Date.now().toString(),
      url,
      title: `Video from ${new URL(url).hostname}`,
      format: format.format,
      quality: format.quality,
      progress: 0,
      status: 'downloading',
      timestamp: new Date(),
      speed: '0 MB/s',
      size: '0 MB'
    };

    setDownloads(prev => [newDownload, ...prev]);
    setShowFormats(false);
    setUrl('');

    simulateDownload(newDownload.id);
  };

  const simulateDownload = (id: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setDownloads(prev => 
          prev.map(d => 
            d.id === id 
              ? { ...d, progress: 100, status: 'completed', speed: '0 MB/s' }
              : d
          )
        );

        setTimeout(() => {
          setDownloads(prev => {
            const completed = prev.find(d => d.id === id);
            if (completed) {
              setHistory(h => [{ ...completed, status: 'completed' }, ...h]);
            }
            return prev.filter(d => d.id !== id);
          });
        }, 2000);
      } else {
        const speed = (Math.random() * 5 + 1).toFixed(2);
        const size = ((progress / 100) * 50).toFixed(2);
        
        setDownloads(prev => 
          prev.map(d => 
            d.id === id 
              ? { ...d, progress, speed: `${speed} MB/s`, size: `${size} MB` }
              : d
          )
        );
      }
    }, 500);
  };

  const deleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto">
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 text-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">BotCraftCentral</h1>
              <p className="text-sm opacity-90 mt-1">Powered by RITU RAJ PRINCE</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              {darkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </div>
        </header>

        <nav className="bg-white dark:bg-gray-800 shadow-md">
          <div className="flex">
            <button
              onClick={() => setActiveTab('download')}
              className={`flex-1 py-4 px-6 flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'download'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Download size={20} />
              <span className="font-medium">Download</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-4 px-6 flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'history'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <History size={20} />
              <span className="font-medium">History</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 py-4 px-6 flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'settings'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </nav>

        <main className="p-6">
          {activeTab === 'download' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
                  Download Video or Audio
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Paste Video URL
                    </label>
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://youtube.com/watch?v=... or Instagram, Facebook, etc."
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <button
                    onClick={analyzeUrl}
                    disabled={!url.trim() || isAnalyzing}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Download size={20} />
                        Analyze URL
                      </>
                    )}
                  </button>
                </div>
              </div>

              {showFormats && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                    Select Quality
                  </h3>
                  <div className="space-y-2">
                    {availableFormats.map((format, index) => (
                      <button
                        key={index}
                        onClick={() => startDownload(format)}
                        className="w-full flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          {format.type === 'video' ? (
                            <Video className="text-blue-600" size={24} />
                          ) : (
                            <Music className="text-purple-600" size={24} />
                          )}
                          <div className="text-left">
                            <div className="font-medium text-gray-800 dark:text-white">
                              {format.quality}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {format.format.toUpperCase()} - {format.type}
                            </div>
                          </div>
                        </div>
                        <Download className="text-gray-400" size={20} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {downloads.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                    Active Downloads
                  </h3>
                  <div className="space-y-4">
                    {downloads.map((download) => (
                      <div key={download.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="font-medium text-gray-800 dark:text-white">
                              {download.title}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {download.quality} - {download.format.toUpperCase()}
                            </div>
                          </div>
                          {download.status === 'completed' && (
                            <CheckCircle className="text-green-500" size={24} />
                          )}
                        </div>
                        <div className="space-y-2">
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${download.progress}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                            <span>{download.progress.toFixed(0)}%</span>
                            <span>{download.speed} - {download.size}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                  Download History
                </h2>
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="text-sm text-red-600 hover:text-red-700 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>
              {history.length === 0 ? (
                <div className="text-center py-12">
                  <History className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-500 dark:text-gray-400">No download history yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <CheckCircle className="text-green-500" size={24} />
                        <div>
                          <div className="font-medium text-gray-800 dark:text-white">
                            {item.title}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {item.quality} - {item.format.toUpperCase()} - {item.timestamp.toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteHistoryItem(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
                Settings
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-800 dark:text-white mb-2">Appearance</h3>
                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">Dark Mode</span>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        darkMode ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                          darkMode ? 'transform translate-x-7' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-800 dark:text-white mb-2">Download Settings</h3>
                  <div className="space-y-3">
                    <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Default Quality
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white">
                        <option>1080p</option>
                        <option>720p</option>
                        <option>480p</option>
                        <option>360p</option>
                      </select>
                    </div>
                    <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Download Location
                      </label>
                      <input
                        type="text"
                        value="/storage/emulated/0/Download/BotCraftCentral"
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-800 dark:text-white mb-2">About</h3>
                  <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Version</span>
                      <span className="text-gray-800 dark:text-white font-medium">1.0.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Developer</span>
                      <span className="text-gray-800 dark:text-white font-medium">RITU RAJ PRINCE</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <h3 className="font-medium text-blue-900 dark:text-blue-300 mb-2">Premium Features</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
                    Upgrade to premium for faster downloads, batch processing, and more!
                  </p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    Upgrade to Premium
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
