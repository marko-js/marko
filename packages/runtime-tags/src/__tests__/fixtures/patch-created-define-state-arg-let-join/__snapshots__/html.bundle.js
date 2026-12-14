// template.marko
const $Box_content__walks = " D l";
const $Box_content__template = "<button class=inc> </button>";
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
_shells({
	a: "a;b%;<!><!><!>",
	a8: `a8 !c>a2 a6;${/*@__PURE__*/ ((_w0, _w1) => ` D l/${_w0}&/${_w1}&`)($Box_content__walks, $Label_content__walks)};${/*@__PURE__*/ ((_w0, _w1) => `<button class=q> </button>${_w0}${_w1}`)($Box_content__template, $Label_content__template)}`,
	a9: "a9,<p>ok</p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			_html(`<button class=q>${_text_mark($scope1_id, "b", q)}</button>${_el_mark($scope1_id, "a")}`);
			const Box = { content: _content("a0", ({ v }) => {
				const $scope3_id = _scope_id();
				_scope_reason();
				let n = 0;
				_html(`<button class=inc>${_text_mark($scope3_id, "b", n)}</button>${_el_mark($scope3_id, "a")}`);
				_script($scope3_id, "a1");
				_script($scope3_id, "a2");
				_patch_let($scope3_id, "a3", n);
				_scope($scope3_id, {
					e: v,
					f: n
				});
			}, $scope1_id) };
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "c", 0);
			Box.content({ v: q });
			_patch_child_end();
			const Label = { content: _content("a4", ({ v }) => {
				const $scope4_id = _scope_id();
				const $scope4_reason = _scope_reason();
				let m = 1;
				_html(`<em>${_text_mark($scope4_id, "a", v + m)}</em>`);
				_patch_let($scope4_id, "a5", m);
				_scope($scope4_id, {
					d: v,
					e: _write_if($scope4_reason, 0) && m
				});
			}, $scope1_id) };
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope1_id, "d", 1);
			Label.content({ v: q });
			_patch_child_end();
			_script($scope1_id, "a6");
			_patch_let($scope1_id, "a7", q);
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
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a8", "a9"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
