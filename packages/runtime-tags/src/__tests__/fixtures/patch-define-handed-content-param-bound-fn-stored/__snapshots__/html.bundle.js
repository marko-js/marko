// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2));
	_dynamic_tag($scope0_id, "a", input.content, { fn: _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "b0", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b1", (($fg__input_content ? " d" : "") + ($fg__input_title ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.content,
		e: input.title
	}) || $fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 1), $cg__input_title = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_html("<output id=out></output>");
	const Body = { content: _content_resume("a0", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "xe", fn);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
		_unfilled_if($scope0_reason, 0) && ($cg__input_label || $cg__input_title) && _patch_subscribe($scope1_id, "a2");
		_script($scope1_id, "a1", 1, $cg__input_label ? 2 : 1, "e" + (_filled_guard($scope0_reason, 0) ? " ^d" : ""), "a3", (2 | _updates_from($scope0_reason, 0)) << 1, 0);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			e: fn,
			_: _scope_with_id($scope0_id)
		}), $cg__input_label && "a2");
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		content: Body,
		title: input.title
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: input.label,
		g: _write_if($scope0_reason, 0) && $input_label__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && $cg__input_title && _patch_subscribers($scope0_id, "a4", "d");
}, 1);
