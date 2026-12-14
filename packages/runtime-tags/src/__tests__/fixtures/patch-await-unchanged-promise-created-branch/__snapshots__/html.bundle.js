// template.marko
_shells({
	a2: "a2 a0 a5;D ;<span> </span>",
	a: "a !a3; b%;<button>set</button><!><!>",
	a1: [[[["Pa", "a2"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let $count__closures;
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$count__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", resolveAfter(1, 1), (value) => {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", count + value)}</span>`);
				_patch_write($scope2_id, "wc", value, 1);
				_subscribe($count__closures, _scope($scope2_id, { c: value }), "a0");
			}, 1, 0, 0, 0, 0, 0);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && count,
		g: $count__closures
	});
}, 1);
