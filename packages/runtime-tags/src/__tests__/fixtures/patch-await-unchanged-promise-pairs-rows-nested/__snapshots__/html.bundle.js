// template.marko
_shells({
	a2: "a2 a0 a6;D ;<span> </span>",
	a3: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: "a !a4; bD l%;<button>set</button><p> </p><!><!>",
	a1: [[[["Pa", "a3"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let $count__closures;
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		$count__closures ||= /* @__PURE__ */ new Set();
		_await($scope1_id, "a", resolveAfter(i, 1), (value) => {
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", resolveAfter(value + 1, 1), (next) => {
				const $scope3_id = _scope_id();
				_html(`<span>${_text_mark($scope3_id, "a", count + next)}</span>`);
				_patch_write($scope3_id, "wc", next, 1);
				_subscribe($count__closures, _scope($scope3_id, { c: next }), "a0");
			}, 1, 0, 0, 0, 0, 0);
			_scope($scope2_id, {});
		}, 1, 0, 0, 0, 0, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "a1", 0, 0);
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, { h: $count__closures });
}, 1);
