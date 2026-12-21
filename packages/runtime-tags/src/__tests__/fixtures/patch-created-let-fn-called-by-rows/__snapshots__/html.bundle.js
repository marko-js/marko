// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 !;b%;<!><!><!>",
	a3: "a3 a4!a0; D ;<button> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const sizes = [{ id: "s" }, { id: "m" }];
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $scope1_page = _page_render();
			let sel = sizes[0];
			const isSel = (s) => s.id === sel.id;
			_for_of(sizes, (size) => {
				const $scope2_id = _scope_id();
				_html(`<button${isSel(size) ? " class=on" : ""}>${_text_mark($scope2_id, "b", size.id, 0, 0, 0)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_patch_write($scope2_id, "wd", size, 1);
				_scope($scope2_id, {
					d: size,
					_: _scope_with_id($scope1_id)
				});
			}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "a3", 0, 0);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "we", sizes);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wf", sizes[0]);
			$scope1_page || _patch_let($scope1_id, "a2", { id: sel?.id });
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "we", sizes, 1);
	$ui__input_show && _patch_write($scope0_id, "wf", sizes[0], 1);
	_scope($scope0_id, {
		e: $ui__input_show && sizes,
		f: $ui__input_show && sizes[0]
	});
}, 1);
