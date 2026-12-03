// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=count>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { c: count });
});

// tags/panel.marko
var panel_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_shared("c0", () => {
		const $scope1_id = _scope_id();
		_html("<aside>");
		counter_default({});
		_html("</aside>");
		_scope($scope1_id, {});
	}, 0, $scope0_id, "a");
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			panel_default({});
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	panel_default({});
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: show });
}, 1);
