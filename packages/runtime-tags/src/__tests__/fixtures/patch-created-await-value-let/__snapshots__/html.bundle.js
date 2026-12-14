// template.marko
_shells({
	a4: "a4 !a0; D%c%;<button><!> <!></button>",
	a: "a;E l%;<main><h1> </h1><!></main>",
	a3: [[[["Pa", "a4"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_value = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.value, (v) => {
				const $scope2_id = _scope_id();
				let open = false;
				_html(`<button>${_text_mark($scope2_id, "b", "open")} ${_text_mark($scope2_id, "c", v, _write_guard($scope0_reason, 3) * 2, $scope0_reason, 3)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_patch_let($scope2_id, "a1", open);
				_scope($scope2_id, { f: open });
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a2");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a3"], $scope0_reason, 2);
	_html("</main>");
	$fg__input_value && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a2", "g");
	_scope($scope0_id, { g: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.value }) || $fg__input_value && $ui__input_show && _patch_write($scope0_id, "xg", input.value, !_server_guard($scope0_reason, 3));
}, 1);
