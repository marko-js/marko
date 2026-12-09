// tags/my-for.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;b%;<!><!><!>"
});
var my_for_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_to = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_to(input.to, 0, 1, (num) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.content, [num], 1, 0, 1, _write_guard($scope0_reason, 2), $scope0_reason, 0, 0, 2);
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "b0");
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			M: _unfilled_if($scope0_reason, 2) && num,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b1", $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_to || _unfilled_if($scope0_reason, 2)) && input.content }) || $fg__input_content && $ui__input_to && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a2: "a2 a1!a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_to = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_set_scope_reason($uf__input_to << 1 | $uf__input_to << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	my_for_default({
		to: input.to,
		content: _content_resume("a2", (i) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_patch_write($scope1_id, "xd", i);
			_html(`<button class=r>${_text_mark($scope1_id, "b", n)}</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a0");
			_subscribe($n__closures, _scope($scope1_id, {
				d: i,
				_: _scope_with_id($scope0_id)
			}), "a1");
		}, $scope0_id)
	});
	_patch_child_end();
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		e: n,
		f: $n__closures,
		a: _existing_scope($childScope)
	});
	_resume_branch($scope0_id);
}, 1);
