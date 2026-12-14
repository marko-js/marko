// tags/inner.marko
const $template$1 = "<!><!><!>";
const $setup$3 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var inner_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_fn = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_fn = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, { held: input.fn }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_content ? " d" : "") + ($fg__input_fn ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_fn && input.content,
		e: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_fn && input.fn
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1)), $fg__input_fn && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.fn, !_server_guard($scope0_reason, 2)));
});

// tags/mid.marko
const $setup$2 = [
	[],
	[],
	["a>", $setup$3]
];
_shells({
	c1: "c1",
	c: [$setup$2, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var mid_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_fn = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_fn << 1 | $uf__input_fn << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	inner_default({
		fn: input.fn,
		content: _content_resume("c1", ({ held }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_patch_write($scope1_id, "xd", held);
			_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "c0", 1, 1);
			_scope($scope1_id, { d: held });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ d: "d;b%;<!><!><!>" });
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2));
	_dynamic_tag($scope0_id, "a", input.content, { fn: _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "d0", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "d1", (($fg__input_content ? " d" : "") + ($fg__input_title ? " e" : "")).slice(1), $scope0_reason, 0);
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
	a0: [[
		[],
		[],
		["a>", $setup$2]
	]],
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({
		title: input.title,
		content: _content_resume("a0", ({ fn }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			mid_default({ fn });
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope) });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope2) });
}, 1);
