// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_fn = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_fn = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, { fn: input.fn }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_content ? " d" : "") + ($fg__input_fn ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_fn && input.content,
		e: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_fn && input.fn
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1)), $fg__input_fn && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.fn, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a2: "a2",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0));
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + input.title;
		}, "a0", $scope0_id),
		content: _content_resume("a2", ({ fn }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_patch_write($scope1_id, "xe", fn);
			_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a1", 1, 1);
			_scope($scope1_id, { e: fn });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: input.title,
		a: _existing_scope($childScope)
	});
}, 1);
