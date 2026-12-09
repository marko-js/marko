// template.marko
_shells({ a: "a !a1;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const unit = "km";
			forOf([1, 2], (i) => {
				const $scope2_id = _scope_id();
				forOf([1], (j) => {
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "a", $global$1.brand + unit, $scope0_page)}</em>`);
					_fill_global_subscribe("a0", $scope3_id, 1);
					_scope($scope3_id, { _: _scope_with_id($scope2_id) });
				});
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
			});
			_scope($scope1_id, { b: $scope0_page && unit });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, { c: open });
}, 1);
