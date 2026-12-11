// template.marko
_shells({
	a3: "a3 !a0; D%c%;<button class=q><!>:<!></button>",
	a: "a !;b%;<!><!><!>",
	a2: [[[["Pa", "a3"], "a5"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				let q = "k";
				_html(`<button class=q>${_text_mark($scope2_id, "b", q)}:${_text_mark($scope2_id, "c", x, 2)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_patch_let($scope2_id, "a1", q);
				_scope($scope2_id, { f: q });
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a4", p);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && p });
}, 1);
