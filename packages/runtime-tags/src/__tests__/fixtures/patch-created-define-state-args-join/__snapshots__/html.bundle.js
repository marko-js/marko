// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
_shells({
	a: "a;b%;<!><!><!>",
	a6: `a6 !a3;${/*@__PURE__*/ ((_w0) => ` D /&l/${_w0}&`)($Label_content__walks)};${/*@__PURE__*/ ((_w0) => `<button class=q> </button>${_w0}`)($Label_content__template)}`,
	a7: "a7,<p>ok</p>"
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
			const Box = { content: _content("a0", ({ a, b }) => {
				const $scope3_id = _scope_id();
				_scope_reason();
				_script($scope3_id, "a1", 0);
				_scope($scope3_id, {
					c: a,
					d: b
				});
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "c", 0);
			Box.content({
				a: q,
				b: r
			});
			_patch_child_end();
			const Label = { content: _content("a2", ({ a, b }) => {
				const $scope4_id = _scope_id();
				const $scope4_reason = _scope_reason();
				_html(`<em>${_text_mark($scope4_id, "a", a + b, _write_guard($scope4_reason, 0), $scope4_reason, 0)}</em>`);
				_scope($scope4_id, {
					d: _write_if($scope4_reason, 2) && a,
					e: _write_if($scope4_reason, 1) && b
				});
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope2 = _peek_scope_id($scope1_id, "d", 1);
			Label.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_script($scope1_id, "a3");
			_patch_let($scope1_id, "a4", q);
			_patch_let($scope1_id, "a5", r);
			_scope($scope1_id, {
				e: q,
				c: _existing_scope($childScope),
				d: _existing_scope($childScope2)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a6", "a7"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
