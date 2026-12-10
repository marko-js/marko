// template.marko
_shells({
	a: "a !a6;b%b D ;<!><!><button class=inc> </button>",
	a5: "a5 >a>a2!a4;0&D l ;<span> </span><button class=set>set</button>"
});
_stateful_return("a1");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	const Thing = { content: _content("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = n;
		const $valueChange2 = _resume_scoped(function(v) {
			n = n + v;
		}, "a0", $scope1_id) || void 0;
		_subscribe($n__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			U: $valueChange2
		}), "a2", 0);
		_resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "a", 0, 1, $scope0_id);
			let value = Thing.content({});
			_var($scope2_id, "b", $childScope, "a3");
			_patch_child_end($childScope, $scope0_id);
			_html(`<span>${_text_mark($scope2_id, "c", value)}</span><button class=set>set</button>${_el_mark($scope2_id, "d")}`);
			_script($scope2_id, "a4");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	_html(`<button class=inc>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		g: n,
		h: $n__closures
	});
}, 1);
