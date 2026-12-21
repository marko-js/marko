// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: "a3 !a0; D /&;<button class=q> </button>",
	a6: "a6,<p>ok</p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			let r = "r";
			_html(`<button class=q>${_text_mark($scope1_id, "b", q)}</button>${_el_mark($scope1_id, "a")}`);
			const Box = { content: _content("a1", ({ a, b }) => {
				const $scope3_id = _scope_id();
				const $scope3_reason = _scope_reason();
				const c = a + b;
				_script($scope3_id, "a2", 0);
				_scope($scope3_id, {
					c: _write_if($scope3_reason, 2) && a,
					d: _write_if($scope3_reason, 1) && b,
					f: c
				});
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "c", 0);
			Box.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a4", q);
			_patch_let($scope1_id, "a5", r);
			_scope($scope1_id, {
				d: q,
				c: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3", "a6"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
