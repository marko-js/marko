// template.marko
_shells({ a: "a !a2;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	const unit = ["k", "m"].join("");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const fmt = _resume_scoped((b) => b + unit, "a0", $scope1_id);
			_html(`<em>${_text_mark($scope1_id, "a", fmt($global$1.brand), $scope0_page)}</em>`);
			_fill_global_subscribe("a1", $scope1_id, 1);
			_scope($scope1_id, { b: $scope0_page && fmt });
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_write($scope0_id, "wd", unit, 1);
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		c: open,
		d: unit
	});
}, 1);
