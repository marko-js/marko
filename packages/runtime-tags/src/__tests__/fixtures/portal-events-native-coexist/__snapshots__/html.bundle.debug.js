// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let log = [];
	let nativeLabel = "n1";
	let nativeEnabled = true;
	let portalMounted = true;
	_html(`<div id=box><button id=inner-bubble>Bubble</button>${_el_mark($scope0_id, "#button/1")}<button id=inner-stop>Stop</button>${_el_mark($scope0_id, "#button/2")}</div>${_el_mark($scope0_id, "#div/0")}`);
	_if(() => {
		if (portalMounted) {
			const $scope1_id = _scope_id();
			_script($scope1_id, "__tests__/template.marko_1_log#0:8", 0);
			_scope($scope1_id, {}, "__tests__/template.marko", "32:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_html(`<button id=update-native>Update Native</button>${_el_mark($scope0_id, "#button/4")}<button id=toggle-native>Toggle Native</button>${_el_mark($scope0_id, "#button/5")}<button id=toggle-portal>Toggle Portal</button>${_el_mark($scope0_id, "#button/6")}<output>${_text_mark($scope0_id, "#text/7", log.join(","))}</output>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_nativeEnabled#10");
	_scope($scope0_id, {
		log,
		nativeLabel,
		nativeEnabled,
		portalMounted
	}, "__tests__/template.marko", 0, {
		log: "1:6",
		nativeLabel: "2:6",
		nativeEnabled: "3:6",
		portalMounted: "4:6"
	});
}, 1);
