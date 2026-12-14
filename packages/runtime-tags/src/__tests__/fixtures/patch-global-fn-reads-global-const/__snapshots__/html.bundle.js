// template.marko
_shells({ a: "a !a3;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const unit = $global$1.unit;
			const fmt = _bind_resume((b) => b + unit, "a0", $scope1_id);
			_html(`<em>${_text_mark($scope1_id, "a", fmt($global$1.brand), $scope0_page)}</em>`);
			_fill_global_subscribe("a1", $scope1_id);
			_fill_global_subscribe("a2", $scope1_id, 1);
			_scope($scope1_id, {
				b: $scope0_page && unit,
				c: $scope0_page && fmt
			});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, { c: open });
}, 1);
