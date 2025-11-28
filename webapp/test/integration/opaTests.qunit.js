/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["data/project1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
