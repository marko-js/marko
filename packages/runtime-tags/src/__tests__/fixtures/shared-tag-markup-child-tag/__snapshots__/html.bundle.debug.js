// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=count>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko_0");
	_scope($scope0_id, { count }, "__tests__/tags/counter.marko", 0, { count: "1:6" });
});

// tags/panel.marko
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/panel.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		_html("<aside>");
		counter_default({});
		_html("</aside>");
		_scope($scope1_id, {}, "__tests__/tags/panel.marko", "1:2");
	}, 0, $scope0_id, "#shared/0");
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			panel_default({});
			_scope($scope1_id, {}, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	panel_default({});
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
