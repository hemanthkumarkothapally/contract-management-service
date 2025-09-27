/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["cms/project1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
