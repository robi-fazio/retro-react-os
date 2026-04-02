import Window from './Window'
import './FolderWindow.css'

function FolderWindow({
    folderName = "Empty Folder",
    itemCount = 0,
    diskInfo = "227K in disk    173K available",
    onClose,
    onFocus,
    zIndex,
    initialPosition,
    initialSize
}) {
    return (
        <Window
            title={folderName}
            onClose={onClose}
            onFocus={onFocus}
            zIndex={zIndex}
            initialPosition={initialPosition}
            initialSize={initialSize || { width: 400, height: 300 }}
        >
            <div className="folder-window">
                {/* Folder Header */}
                <div className="folder-header">
                    <span className="folder-info">{itemCount} items</span>
                    <span className="folder-disk-info">{diskInfo}</span>
                </div>

                {/* Folder Content Area */}
                <div className="folder-content">
                    {/* Empty folder for now - can add icons/files later */}
                </div>
            </div>
        </Window>
    )
}

export default FolderWindow
