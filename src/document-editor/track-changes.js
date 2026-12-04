this.default = function () {

    //Documenteditor control rendering starts
    var hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    var container = new ej.documenteditor.DocumentEditorContainer({
        serviceUrl:hostUrl, enableToolbar: true, toolbarMode: 'Ribbon', height: '100%', showPropertiesPane: false,
        enableTrackChanges: true, userColor: '#b70f34',documentEditorSettings: { showRuler: true },
        fileMenuItems: [
            'New',
            'Open',
            {
            text: 'Export',
            id: 'custom_item',
            iconCss: 'e-icons e-export',
            items: [
                { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },

                { id: 'docx', text: 'Word Document (*.docx)' },

                { id: 'dotx', text: 'Word Template (*.dotx)' },

                { id: 'text', text: 'Plain Text (*.txt)' },

                { id: 'pdf', text: 'PDF (*.pdf)' },

                { id: 'html', text: 'HyperText Markup Language (*.html)' },

                { id: 'rtf', text: 'Rich Text Format (*.rtf)' },

                { id: 'md', text: 'Markdown (*.md)' },

                { id: 'odt', text: 'OpenDocument Text (*.odt)' },

                { id: 'wordml', text: 'Word XML Document (*.xml)' }
            ],
            },
            'Print',
        ],
        fileMenuItemClick: function (args) {
            if (args.item.id) {
            var value = args.item.id;
                switch (value) {
                    case 'docx':
                      container.documentEditor.save(container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName, 'Docx');
                      break;
                    case 'sfdt':
                      container.documentEditor.save(container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName, 'Sfdt');
                      break;
                    case 'text':
                      container.documentEditor.save(container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName, 'Txt');
                      break;
                    case 'dotx':
                      container.documentEditor.save(container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName, 'Dotx');
                      break;
                    case 'pdf':
                      formatSave('Pdf');
                      break;
                    case 'html':
                      formatSave('Html');
                      break;
                    case 'odt':
                      formatSave('Odt');
                      break;
                    case 'md':
                      formatSave('Md');
                      break;
                    case 'rtf':
                      formatSave('Rtf');
                      break;
                    case 'wordml':
                      formatSave('Xml');
                      break;
                }
            }
        },
    });
    function formatSave(type) {
        ej.popups.createSpinner({
            target: document.getElementById('container'),
        });
        ej.popups.showSpinner(document.getElementById('container'));
        var format = type;
        var url = container.documentEditor.serviceUrl + 'Export';
        var http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob'; // Set the responseType to 'blob' to handle binary data

        // Prepare data to send
        var sfdt = {
            Content: container.documentEditor.serialize(),
            Filename: container.documentEditor.documentName,
            Format: '.' + format,
        };

        // Set up event listener for the response
        http.onload = function () {
            if (http.status === 200) {
            // Handle the response blob here
            var responseData = http.response;

            // Create a Blob URL for the response data
            var blobUrl = URL.createObjectURL(responseData);

            // Create a link element and trigger the download
            var downloadLink = document.createElement('a');
            downloadLink.href = blobUrl;
            downloadLink.download =
                container.documentEditor.documentName + '.' + format.toLowerCase();
            document.body.appendChild(downloadLink);
            ej.popups.hideSpinner(document.getElementById('container'));
            downloadLink.click();

            // Cleanup: Remove the link and revoke the Blob URL
            document.body.removeChild(downloadLink);
            URL.revokeObjectURL(blobUrl);
            } else {
            // Handle errors
            console.error('Request failed with status:', http.status);
            ej.popups.hideSpinner(document.getElementById('container'));
            }
        };

        // Send the request with JSON.stringify(sfdt) as the request body
        http.send(JSON.stringify(sfdt));
    }
    ej.documenteditor.DocumentEditorContainer.Inject(ej.documenteditor.Toolbar, ej.documenteditor.Ribbon);
    container.appendTo('#container');
    var defaultDocument = {"sfdt":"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"};
    var waitingPopUp = document.getElementById('waiting-popup');
    container.documentEditor.open(JSON.stringify(defaultDocument));    
    container.documentEditor.documentName = 'Track Changes'; 
    // TitleBar sample starts
titleBarDiv = document.getElementById('documenteditor_titlebar');
    initializeTitleBar(true); 
    updateDocumentTitle();
    wireEventsInTitleBar();
    container.documentChange = function () {
        updateDocumentTitle();
    };
     var documentTitle;
     var documentTitleContentEditor;
     var titleBarDiv;
     var print;
     var openBtn;
     var download;
     var isPropertiesPaneEnabled;
     function initializeTitleBar(isShareNeeded) {
         documentTitle = ej.base.createElement('label', { id: 'documenteditor_title_name', styles: 'text-transform:capitalize;font-weight:400;text-overflow:ellipsis;white-space:pre;overflow:hidden;user-select:none;cursor:text' });
         documentTitleContentEditor = ej.base.createElement('div', { id: 'documenteditor_title_contentEditor', className: 'single-line' });
         documentTitleContentEditor.appendChild(documentTitle);
         titleBarDiv.appendChild(documentTitleContentEditor);
         documentTitleContentEditor.setAttribute('title', 'Document Name. Click or tap to rename this document.');
         var btnStyles = 'float:right;background: transparent;box-shadow:none; font-family: inherit;border-color: transparent;' +
             'border-radius: 2px;color:inherit;font-size:12px;text-transform:capitalize;margin-top:4px;height:28px;font-weight:400';
         print = addButton('e-de-icon-Print e-de-padding-right', 'Print', btnStyles, 'de-print', 'Print this document (Ctrl+P).', false);
         openBtn = addButton('e-de-icon-Open e-de-padding-right', 'open', btnStyles, 'de-open', 'Open', false);
         var items = [
            { text: 'Syncfusion Document Text (*.sfdt)', id: 'sfdt' },
            { text: 'Word Document (*.docx)', id: 'word' },
            { text: 'Word Template (*.dotx)', id: 'dotx'},
            { text: 'Plain Text (*.txt)', id: 'txt'},
        ];
         download = addButton('e-de-icon-Download e-de-padding-right', 'Download', btnStyles, 'documenteditor-share', 'Download this document.', true, items);
         if (!isShareNeeded) {
             download.element.style.display = 'none';
         }
         else {
             openBtn.element.style.display = 'none';
         }
     }
     function wireEventsInTitleBar() {
         print.element.addEventListener('click', onPrint);
         openBtn.element.addEventListener('click', function (e) {
             if (e.target.id === 'de-open') {
                 var fileUpload = document.getElementById('uploadfileButton');
                 fileUpload.value = '';
                 fileUpload.click();
             }
         });
         documentTitleContentEditor.addEventListener('keydown', function (e) {
             if (e.keyCode === 13) {
                 e.preventDefault();
                 documentTitleContentEditor.contentEditable = 'false';
                 if (documentTitleContentEditor.textContent === '') {
                     documentTitleContentEditor.textContent = 'Document1';
                 }
             }
         });
         documentTitleContentEditor.addEventListener('blur', function () {
             if (documentTitleContentEditor.textContent === '') {
                 documentTitleContentEditor.textContent = 'Document1';
             }
             documentTitleContentEditor.contentEditable = 'false';
             container.documentEditor.documentName = documentTitle.textContent;
         });
         documentTitleContentEditor.addEventListener('click', function () {
             updateDocumentEditorTitle();
         });
     }
     function updateDocumentEditorTitle() {
         documentTitleContentEditor.contentEditable = 'true';
         documentTitleContentEditor.focus();
         window.getSelection().selectAllChildren(documentTitleContentEditor);
     }
     function updateDocumentTitle() {
         if (container.documentEditor.documentName === '') {
             container.documentEditor.documentName = 'Untitled';
         }
         documentTitle.textContent = container.documentEditor.documentName;
     }
     function onPrint() {
         container.documentEditor.print();
     }
     function onExportClick(args) {
         var value = args.item.id;
         switch (value) {
             case 'word':
                 save('Docx');
                 break;
             case 'sfdt':
                 save('Sfdt');
                 break;
            case 'txt':
                save('Txt');
                break;
            case 'dotx':
                save('Dotx');
                break;
         }
     }
     function save(format) {
         container.documentEditor.save(container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName, format);
     }
     function setTooltipForPopup() {
        document.getElementById('documenteditor-share-popup').querySelectorAll('li')[0].setAttribute('title', 'Download a copy of this document to your computer as an SFDT file.');
        document.getElementById('documenteditor-share-popup').querySelectorAll('li')[1].setAttribute('title', 'Download a copy of this document to your computer as a DOCX file.');
        document.getElementById('documenteditor-share-popup').querySelectorAll('li')[2].setAttribute('title', 'Download a copy of this document to your computer as a DOTX file.');
        document.getElementById('documenteditor-share-popup').querySelectorAll('li')[3].setAttribute('title', 'Download a copy of this document to your computer as a TXT file.');
    }
     function addButton(iconClass, btnText, styles, id, tooltipText, isDropDown, items) {
         var button = ej.base.createElement('button', { id: id, styles: styles });
         titleBarDiv.appendChild(button);
         button.setAttribute('title', tooltipText);
         if (isDropDown) {
             var dropButton = new ej.splitbuttons.DropDownButton({ select: onExportClick, items: items, iconCss: iconClass, cssClass: 'e-caret-hide', content: btnText, open: function () { setTooltipForPopup(); } }, button);
             return dropButton;
         }
         else {
             var ejButton = new ej.buttons.Button({ iconCss: iconClass, content: btnText }, button);
             return ejButton;
         }
     } 
      function showButtons(show) {
        var displayStyle = show ? 'block' : 'none';

        if (print) {
            print.element.style.display = displayStyle;
        }
        if (download) {
            download.element.style.display = displayStyle;
        }
    }

    // Track Changes revision color dropdown data
    var revisionColorData = [
        { Text: 'By author', Value: 'byAuthor' },
        { Text: 'Blue', Value: '#0000FF' },
        { Text: 'Red', Value: '#FF0000' },
        { Text: 'Pink', Value: '#FFC0CB' },
        { Text: 'Yellow', Value: '#FFFF00' }
    ];

    var fields = { text: 'Text', value: 'Value' };

    // Insertion color dropdown
    var insertionDrop = new ej.dropdowns.DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Insertion',
        floatLabelType: 'Never',
        width: '100%',
        change: function () {
            applyBtn.disabled = false;
        }
    });
    insertionDrop.appendTo('#insertion-color');

    // Deletion color dropdown
    var deletionDrop = new ej.dropdowns.DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Deletion',
        floatLabelType: 'Never',
        width: '100%',
        change: function () {
            applyBtn.disabled = false;
        }
    });
    deletionDrop.appendTo('#deletion-color');

    // Inserted rows color dropdown
    var insertedRowsDrop = new ej.dropdowns.DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Inserted Rows',
        floatLabelType: 'Never',
        width: '100%',
        change: function () {
            applyBtn.disabled = false;
        }
    });
    insertedRowsDrop.appendTo('#inserted-rows-color');

    // Deleted rows color dropdown
    var deletedRowsDrop = new ej.dropdowns.DropDownList({
        dataSource: revisionColorData,
        fields: fields,
        value: 'byAuthor',
        placeholder: 'Deleted Rows',
        floatLabelType: 'Never',
        width: '100%',
        change: function () {
            applyBtn.disabled = false;
        }
    });
    deletedRowsDrop.appendTo('#deleted-rows-color');

    // Apply button
    var applyBtn = new ej.buttons.Button({
        cssClass: 'e-primary',
        disabled: true
    });
    applyBtn.appendTo('#apply-btn');
    document.getElementById('apply-btn').addEventListener('click', function () {
        if (container) {
            container.documentEditorSettings.revisionSettings = {
                insertRevisionColor: insertionDrop.value,
                deleteRevisionColor: deletionDrop.value,
                insertedRowColor: insertedRowsDrop.value,
                deletedRowColor: deletedRowsDrop.value
            };
        }
    });

    showButtons(false); 
};