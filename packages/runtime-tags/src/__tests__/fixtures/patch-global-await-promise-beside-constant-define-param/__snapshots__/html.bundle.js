// template.marko
_shells({
	a4: "a4;D ;<em> </em>",
	a: "a !a2;b%b ;<!><!><button class=toggle>toggle</button>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	const Panel = { content: _content("a0", ({ unit }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_await($scope1_id, "a", resolveAfter($global$1.brand + unit, 1), (v) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", v, 1, 4, 0)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 0, 0, 4, 0);
		_fill_global_subscribe("a1", $scope1_id);
		_scope($scope1_id, { d: _unfilled_if() && unit });
	}, $scope0_id) };
	_if(() => {
		{
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0);
			Panel.content({ unit: "km" });
			_patch_child_end();
			_scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, { c: open });
}, 1);
