// template.marko
_shells({
	a6: "a6 a1 a7;D ;<span> </span>",
	a5: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: "a;b%;<!><!><!>",
	a2: "a2 !a0; b%;<button>set</button><!><!>",
	a4: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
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
						_subscribe($if_content__count__closures, _scope($scope4_id, { c: w }), "a1");
					}, 1, 0, 0, 0, 0);
					_patch_write($scope3_id, "wc", v, 1);
					_scope($scope3_id, { c: v });
				}, 1, 0, 0, 0, 0);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
			}, 0, $scope1_id, "b", 1, 1, 1, 0, 0, "a4", 0, 0);
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a3", count);
			_scope($scope1_id, { d: $if_content__count__closures });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
