// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a5: "a5 a6 a7!a2;D lD l ;<b> </b><i> </i><button>flip</button>"
});
function $add2(v) {
	return v + 2;
}
function $add(v) {
	return v + 1;
}
_resume("a1", $add2);
_resume("a0", $add);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_start = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let flip = input.start;
			const one = "one";
			const two = "two";
			const pick = flip ? two : one;
			const add1 = $add;
			const add2 = $add2;
			const add = flip ? add2 : add1;
			_html(`<b>${_text_mark($scope1_id, "a", pick)}</b><i>${_text_mark($scope1_id, "b", add(10))}</i><button>flip</button>${_el_mark($scope1_id, "c")}`);
			_script($scope1_id, "a2");
			_patch_write($scope1_id, "we", one, 1);
			_patch_write($scope1_id, "wf", two, 1);
			_patch_write($scope1_id, "wi", add1, 1);
			_patch_write($scope1_id, "wj", add2, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "a4", flip);
			_scope($scope1_id, {
				e: one,
				f: two,
				i: add1,
				j: add2,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	$fg__input_start && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.start }) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 1));
}, 1);
