import './Notification.css';

function Notification({
    type,
    message,
    onClose,
    onConfirm,
    isConfirmation = false
}) {
    const icons = {
        success: '✓',
        error: '✕',
        warning: '!'
    };

    const titles = {
        success: 'Success!',
        error: 'Something went wrong!',
        warning: isConfirmation ? 'Are you sure?' : 'Already Exists!'
    };

    return (
        <div className="notification-overlay" onClick={onClose}>

            <div
                className={`notification-box ${type}`}
                onClick={(e) => e.stopPropagation()}
            >

                <button
                    className="notification-close"
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className="notification-icon">
                    {icons[type]}
                </div>

                <h2>{titles[type]}</h2>

                <p>{message}</p>

                {isConfirmation ? (

                    <div className="confirmation-actions">

                        <button
                            className="cancel-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="delete-button"
                            onClick={onConfirm}
                        >
                            Yes, Delete
                        </button>

                    </div>

                ) : (

                    <button
                        className="notification-ok"
                        onClick={onClose}
                    >
                        Okay
                    </button>

                )}

            </div>

        </div>
    );

}

export default Notification;