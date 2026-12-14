// template.marko
const $Outer_content__walks = "0&D l";
const $Outer_content__template = "<span> </span>";
_shells({
	a: "a !a5;b%b D ;<!><!><button> </button>",
	a4: `a4 >a>>a>a1;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks)};${$Outer_content__template}`
});
_stateful_return("a0");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	const Thing = { content: _content("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		_resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	const Outer = { content: _content("a3", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $childScope = _peek_scope_id($scope2_id, "a", 0, 1, $scope0_id);
		let value = Thing.content({});
		_var($scope2_id, "b", $childScope, "a2");
		_patch_child_end($childScope, $scope0_id);
		_html(`<span>${_text_mark($scope2_id, "c", value)}</span>`);
		_scope($scope2_id, {
			_: $wi__input_show && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope3_id, "a", 1, 0, $scope0_id);
			Outer.content({});
			_patch_child_end($childScope2, $scope0_id);
			_scope($scope3_id, {
				_: $wi__input_show && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a6", n);
	_scope($scope0_id, {
		g: n,
		h: $n__closures
	});
}, 1);
