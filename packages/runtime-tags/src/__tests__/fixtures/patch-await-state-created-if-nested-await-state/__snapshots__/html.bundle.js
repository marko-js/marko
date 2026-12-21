// template.marko
_shells({
	a6: "a6;D ;<b> </b>",
	a4: [[[["Pb", "a6"]]], ";D l%;<p> </p><!><!>"],
	a: "a !a0; D l%;<button> </button><!><!>",
	a2: [[[["Pa", "a4"], "a3"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", Promise.resolve(n), (x) => {
				const $scope2_id = _scope_id();
				let q = Promise.resolve("k");
				_html(`<p>${_text_mark($scope2_id, "a", x)}</p>`);
				_await($scope2_id, "b", q, (y) => {
					const $scope3_id = _scope_id();
					_html(`<b>${_text_mark($scope3_id, "a", y)}</b>`);
					_scope($scope3_id, {});
				}, 1, 1);
				_patch_let($scope2_id, "a5", q);
				_scope($scope2_id, {});
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_scope($scope0_id, { g: n });
}, 1);
