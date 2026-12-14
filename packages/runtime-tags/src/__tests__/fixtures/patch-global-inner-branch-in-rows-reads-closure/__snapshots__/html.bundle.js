// template.marko
_shells({ a: "a !a2;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const unit = "km";
			_if(() => {
				if ($global$1.outer) {
					const $scope2_id = _scope_id();
					forOf([1, 2], (i) => {
						const $scope3_id = _scope_id();
						_if(() => {
							if ($global$1.inner) {
								const $scope4_id = _scope_id();
								_html(`<em>${_escape(unit)}</em>`);
								_scope($scope4_id, {});
								return 0;
							}
						}, $scope3_id, "a", $scope0_page, $scope0_page, 0, 0, 1);
						_fill_global_subscribe("a0", $scope3_id, 1);
						_scope($scope3_id, { _: _scope_with_id($scope2_id) });
					});
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 0;
				}
			}, $scope1_id, "a", $scope0_page, $scope0_page);
			_fill_global_subscribe("a1", $scope1_id, 1);
			_scope($scope1_id, { b: $scope0_page && unit });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, { c: open });
}, 1);
