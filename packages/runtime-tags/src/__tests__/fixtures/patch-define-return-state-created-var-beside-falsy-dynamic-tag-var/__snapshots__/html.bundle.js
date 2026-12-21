// template.marko
_shells({
	a: "a !a0;b%b D%c%;<!><!><button class=n><!>:<!></button>",
	a8: "a8 >a>a5!a3;0&b1bD l ;<!><!><p> </p><button class=c>c</button>"
});
_stateful_return("a4");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	let clicks = 0;
	const Thing = { content: _content("a4", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a5", 0);
		_resume_branch($scope2_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 1, $scope0_id);
			let a = Thing.content({});
			_var($scope1_id, "b", $childScope, "a1");
			_patch_child_end($childScope, $scope0_id);
			const $inputtag_scope = _peek_scope_id();
			let el = _dynamic_tag($scope1_id, "c", input.tag, {}, 10, 0, 0, 1, $scope0_reason, 1, 0, void 0, 0, "a2");
			_var($scope1_id, "d", $inputtag_scope, "a2");
			_html(`<p>${_text_mark($scope1_id, "e", a)}</p><button class=c>c</button>${_el_mark($scope1_id, "f")}`);
			_script($scope1_id, "a3");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a9");
			_scope($scope1_id, {
				h: el,
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a8"], $scope0_reason, 0);
	_html(`<button class=n>${_text_mark($scope0_id, "c", n)}:${_text_mark($scope0_id, "d", clicks, 2)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	$fg__input_tag && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a9", "h");
	_patch_let($scope0_id, "a6", n);
	_patch_let($scope0_id, "a7", clicks);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.tag,
		i: n,
		j: clicks,
		l: $n__closures
	}) || $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "xh", input.tag, !_server_guard($scope0_reason, 1));
}, 1);
