// template.marko
const $Counter_content__walks = " D l";
const $Counter_content__template = "<button> </button>";
_shells({
	a: "a;b%;<!><!><!>",
	a5: `a5 !c>a3 a4;${/*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)($Counter_content__walks)};${/*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($Counter_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Counter = { content: _content("a2", ({ initial }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let count = initial;
		let field = count;
		_html(`<button>${_text_mark($scope1_id, "b", field, 1, 2, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a3");
		_scope($scope1_id, {
			g: field,
			h: _resume_scoped((_new_count) => count = _new_count, "a0", $scope1_id) || void 0
		});
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			let quantity = 1;
			let value = quantity;
			_html(`<button>${_text_mark($scope2_id, "b", value)}</button>${_el_mark($scope2_id, "a")}`);
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope2_id, "c", 0);
			Counter.content({ initial: quantity });
			_patch_child_end();
			_script($scope2_id, "a4");
			_patch_let($scope2_id, "a6", quantity);
			_scope($scope2_id, {
				e: value,
				f: _resume_scoped((_new_quantity) => quantity = _new_quantity, "a1", $scope2_id) || void 0,
				c: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
