// template.marko
_shells({
	a4: "a4 a0 a5;D ;<span> </span>",
	a: "a;b%;<!><!><!>",
	a3: [[[[
		"Pb",
		"a4",
		"1"
	]], ["a1"]], "; b%;<button>set</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__add__closures = /* @__PURE__ */ new Set();
			let n = 1;
			const add = (v) => v + n;
			_html(`<button>set</button>${_el_mark($scope1_id, "a")}`);
			_await($scope1_id, "b", resolveAfter(1, 1), (value) => {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", add(value))}</span>`);
				_patch_write($scope2_id, "wc", value, 1);
				_subscribe($if_content__add__closures, _scope($scope2_id, { c: value }), "a0");
			}, 1, 0, 0, 0, 0, 0, 1);
			_script($scope1_id, "a1");
			_patch_let($scope1_id, "a2", n);
			_scope($scope1_id, { e: $if_content__add__closures });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
