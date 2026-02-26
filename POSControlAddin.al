controladdin "POS Control Addin"
{
    Scripts = 'react-pos/dist/assets/index-DexfZvzW.js';
    StyleSheets = 'react-pos/dist/assets/index-DEndifX4.css';

    StartupScript = 'react-pos/startup.js';
    HorizontalStretch = true;
    VerticalStretch = true;
    RequestedHeight = 600;

    procedure loadItems(ItemsJson: Text);

    procedure init(SettingsJson: Text);

    event OnCreateSalesOrder(CartJson: Text);

    event ControlAddInReady();
}
