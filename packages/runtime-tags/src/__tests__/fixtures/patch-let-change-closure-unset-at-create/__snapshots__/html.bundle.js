// template.marko
_shells({
	a: "a !a4; bDb%l%;<button class=on>on</button><p>A <!></p><!><!>",
	a3: "a3 a6!a1; D ;<button class=inc> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let on = false;
	let lastA = 0;
	const handler = void 0;
	_html(`<button class=on>on</button>${_el_mark($scope0_id, "a")}<p>A ${_text_mark($scope0_id, "b", lastA, 2, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<button class=inc>${_text_mark($scope1_id, "b", count)}</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a1");
			const $countChange = void 0;
			_patch_let($scope1_id, "a2", count, $countChange, 0, 0);
			_scope($scope1_id, {
				c: count,
				_: _scope_with_id($scope0_id),
				d: $countChange
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", on);
	_scope($scope0_id, { i: _write_if($scope0_reason, 0) && handler });
}, 1);
