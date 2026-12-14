// template.marko
_shells({
	a2: "a2;D ;<em> </em>",
	a: "a !a4;E l%b Db%;<main><h1> </h1><!><button>Count <!></button></main>",
	a1: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a3: "a3,<em>closed</em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_promise = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (value) => {
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "a", value, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</em>`);
				_scope($scope3_id, {});
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a0");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<em>closed</em>");
			$wi__input_show && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1", "a3"], $scope0_reason, 2);
	_html(`<button>Count ${_text_mark($scope0_id, "d", count, 2)}</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a4");
	$fg__input_promise && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a0", "i");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		i: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.promise,
		j: count
	}) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xi", input.promise, !_server_guard($scope0_reason, 3));
}, 1);
