// template.marko
_shells({
	a: "a; ;<main></main>",
	a1: "a1;D l%;<p> </p><!><!>",
	a4: "a4,<span>inner</span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $cg__input_inner = _client_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $sg__input_title = _server_guard($scope0_reason, 2), $fg__input_title2 = _filled_guard($scope0_reason, 2), $fg__input_inner = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_title = _filled_guard($scope0_reason, 2);
			const label = input.title + "!";
			$fg__input_title && _patch_write($scope1_id, "xc", label, !$sg__input_title);
			_html(`<p>${_text_mark($scope1_id, "a", label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p>`);
			_if(() => {
				if (input.inner) {
					const $scope2_id = _scope_id();
					_html("<span>inner</span>");
					_script($scope2_id, "a0", 0, _filled_guard($scope0_reason, 2));
					$cg__input_title && _patch_render($scope2_id, "a5");
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 0;
				}
			}, $scope1_id, "b", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a4"], $scope0_reason, 3);
			$fg__input_title && $cg__input_inner && _patch_render($scope1_id, "a5", "c");
			$cg__input_title && _patch_render($scope1_id, "a2");
			$cg__input_inner && _patch_render($scope1_id, "a3");
			_scope($scope1_id, {
				c: label,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 1);
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_title2 && $cg__input_show && _patch_render($scope0_id, "a2", "e");
	$fg__input_inner && $cg__input_show && _patch_render($scope0_id, "a3", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.title,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.inner
	}) || ($fg__input_title2 && $ui__input_show && _patch_write($scope0_id, "xe", input.title, !$sg__input_title), $fg__input_inner && $ui__input_show && _patch_write($scope0_id, "xf", input.inner, !_server_guard($scope0_reason, 3)));
}, 1);
