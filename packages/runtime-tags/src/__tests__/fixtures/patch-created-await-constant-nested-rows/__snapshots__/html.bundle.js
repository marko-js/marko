// template.marko
_shells({
	a2: "a2 a0 a7;D ;<span> </span>",
	a3: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: "a;b%;<!><!><!>",
	a4: "a4 !a5; b%;<button>set</button><!><!>",
	a1: [[[["Pa", "a3"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let $if_content__count__closures;
			let count = 1;
			_html(`<button>set</button>${_el_mark($scope1_id, "a")}`);
			_for_of([1, 2], (i) => {
				const $scope2_id = _scope_id();
				$if_content__count__closures ||= /* @__PURE__ */ new Set();
				_await($scope2_id, "a", resolveAfter(i, 1), (v) => {
					const $scope3_id = _scope_id();
					_await($scope3_id, "a", resolveAfter(i * 10, 2), (w) => {
						const $scope4_id = _scope_id();
						_html(`<span>${_text_mark($scope4_id, "a", count + v + w)}</span>`);
						_patch_write($scope4_id, "wc", w, 1);
						_subscribe($if_content__count__closures, _scope($scope4_id, { c: w }), "a0");
					}, 1, 0, 0, 0, 0, 0);
					_patch_write($scope3_id, "wc", v, 1);
					_scope($scope3_id, { c: v });
				}, 1, 0, 0, 0, 0, 0);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
			}, 0, $scope1_id, "b", 1, 1, 1, 0, 0, "a1", 0, 0);
			_script($scope1_id, "a5");
			_patch_let($scope1_id, "a6", count);
			_scope($scope1_id, { d: $if_content__count__closures });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
