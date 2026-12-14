// template.marko
const $Thing_content__walks = " D%c%l";
const $Thing_content__template = "<button class=own><!>:<!></button>";
_shells({
	a: "a !a6;b%b ;<!><!><button class=inc>inc</button>",
	a5: `a5 >a>a3!>a>a1;${/*@__PURE__*/ ((_w0) => `0${_w0}&D l`)($Thing_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($Thing_content__template)}`
});
_stateful_return("a0");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	const Thing = { content: _content("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let m = 10;
		_html(`<button class=own>${_text_mark($scope1_id, "b", n)}:${_text_mark($scope1_id, "c", m, 2)}</button>${_el_mark($scope1_id, "a")}`);
		const $return = m;
		_script($scope1_id, "a1");
		_patch_let($scope1_id, "a2", m);
		_subscribe($n__closures, _scope($scope1_id, {
			d: m,
			_: _scope_with_id($scope0_id)
		}), "a3");
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "a", 0, 1, $scope0_id);
			let value = Thing.content({});
			_var($scope2_id, "b", $childScope, "a4");
			_patch_child_end($childScope, $scope0_id);
			_html(`<span>${_text_mark($scope2_id, "c", value)}</span>`);
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		f: n,
		g: $n__closures
	});
}, 1);
