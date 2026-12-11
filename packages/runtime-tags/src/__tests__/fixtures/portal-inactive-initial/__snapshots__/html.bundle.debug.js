// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let on = false;
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $portal_mask = _portal_class_item("body", "x", on) | _portal_attr("body", "data-x", on && "yes") << 1 | _portal_style_item("body", "--y", on && "1") << 2;
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", $portal_mask, { "Portal:0": $portal_mask }, 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button id=on>On</button>${_el_mark($scope0_id, "#button/1")}<button id=show>Show</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		show,
		on
	}, "__tests__/template.marko", 0, {
		show: "1:6",
		on: "2:6"
	});
}, 1);
